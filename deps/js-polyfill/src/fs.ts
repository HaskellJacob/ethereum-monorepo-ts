import * as fs from 'fs'
import * as path from 'path'
import {Buffer} from 'buffer'
import {randomInt} from './random'

declare module 'fs' {
  namespace stream {
    interface result {
      bytesRead: number; 
      buffer: Buffer; 
      next: () => void;
    }
    interface callback {
      (err: Error | null, result: stream.result): void;
    }
  }
  let stream: (blobpath: string, chunkBytes: number, callback: stream.callback) => void;
  let streamRandom: (blobpath: string, minChunkBytes: number, maxChunkBytes: number, callback: stream.callback) => void;

  namespace split {
    interface result {
      index: number;
      blobpathChunk: string;
      bytesRead: number; 
      totalBytesRead: number; 
      buffer: Buffer; 
      next: () => void;
    }
    interface callback {
      (err: Error | null, result: split.result): void;
    }
  }
  let split: (
    (blobpath: string, 
      chunkBytes: number,
      folderpath: string, 
      nameChunk: (blobname: string, index: number) => [blobnameChunk: string][0],
      transform: (buffer: Buffer) => [transformedBuffer: Buffer][0],
      callback: split.callback) =>
    void
  );
  let splitRandom: (
    (blobpath: string, 
      minChunkBytes: number, 
      maxChunkBytes: number,
      folderpath: string, 
      nameChunk: (blobname: string, index: number) => [blobnameChunk: string][0],
      transform: (buffer: Buffer) => [transformedBuffer: Buffer][0],
      callback: split.callback) =>
    void
  );

  namespace merge {
    interface result {
      index: number;
      blobpathChunk: string;
      bytesRead: number; 
      totalBytesRead: number; 
      buffer: Buffer; 
      next: () => void;
    }
    interface callback {
      (err: Error | null, result: merge.result): void;
    }
  }
  let merge: (
    (blobpathOut: string, 
      folderpath: string, 
      indexChunk: (blobnameChunk: string) => [index: number][0],
      transform: (buffer: Buffer) => [transformedBuffer: Buffer][0],
      callback: merge.callback) =>
    void
  );

  let safeMkdirSync: typeof fs['mkdirSync'];
  let safeWriteFileSync: typeof fs['writeFileSync'];
  let safeAppendFileSync: typeof fs['appendFileSync'];
}
let extend: (_: typeof fs) => typeof fs;
extend = fs => {
  fs.stream = (blobpath, chunkBytes, callback) => {
    fs.streamRandom(blobpath, chunkBytes, chunkBytes, callback);
  };
  fs.streamRandom = (blobpath, minChunkBytes, maxChunkBytes, callback) => {
    let pickChunkBytes = (
      minChunkBytes ^ maxChunkBytes ?
      () => randomInt(minChunkBytes, maxChunkBytes) :
      () => maxChunkBytes
    );
    let fd = fs.openSync(blobpath, 'r');
    let chunk = new Uint8Array(maxChunkBytes);
    new Promise<void>((resolve, reject) => {
      ;(function read(position = 0) {
        try {
          let chunkBytes = pickChunkBytes();
          let bytesRead = fs.readSync(fd, chunk, 0, chunkBytes, position);
          if (bytesRead == 0) {
            resolve();
          } else {
            let buffer = Buffer.from(bytesRead ^ maxChunkBytes ? chunk.subarray(0, bytesRead) : chunk);
            callback(null, {bytesRead, buffer, next: () => read(position + bytesRead)});
          }
        } catch (reason) {
          reject(reason);
        }
      })();
    })
      .then(
        () => null,
        reason => reason instanceof Error ? reason : new Error()
      )
      .then(err => (
        callback(err, {bytesRead: 0, buffer: Buffer.from(new Uint8Array(0)), next: () => {}})
      ))
      .catch(() => {})
  };

  fs.split = (blobpath, chunkBytes, folderpath, nameChunk, transform, callback) => {
    fs.splitRandom(blobpath, chunkBytes, chunkBytes, folderpath, nameChunk, transform, callback);
  };
  fs.splitRandom = (blobpath, minChunkBytes, maxChunkBytes, folderpath, nameChunk, transform, callback) => {
    let blobname = path.basename(blobpath);
    let totalBytesRead = 0;
    let index = 0;
    fs.streamRandom(blobpath, minChunkBytes, maxChunkBytes, (err, {bytesRead, buffer, next}) => {
      if (err) {
        callback(err, {index, totalBytesRead, blobpathChunk: '', bytesRead, buffer, next});
      } else if (bytesRead > 0) {
        let blobpathChunk = path.join(folderpath, nameChunk(blobname, index));
        totalBytesRead += bytesRead;
        buffer = transform(buffer);
        fs.safeWriteFileSync(blobpathChunk, buffer);
        callback(null, {index, totalBytesRead, blobpathChunk, bytesRead, buffer, next});
        index++;
      } else {
        callback(null, {index: -1, totalBytesRead, blobpathChunk: '', bytesRead, buffer, next});
      }
    })
  };

  fs.merge = (blobpathOut, folderpath, indexChunk, transform, callback) => {
    let totalBytesRead = 0;
    let blobnamesChunk = fs.readdirSync(folderpath);
    blobnamesChunk.sort((blobname0, blobname1) => (
      indexChunk(blobname0) - indexChunk(blobname1)
    ));
    ;(function merge(i = 0) {
      let index = -1;
      let blobpathChunk = '';
      let buffer: Buffer | null = null;
      let bytesRead = 0;
      let next = () => {};
      let err: Error | null = null;
      try {
        if (i ^ blobnamesChunk.length) {
          let blobnameChunk = blobnamesChunk[i];
          index = indexChunk(blobnameChunk);
          blobpathChunk = path.join(folderpath, blobnameChunk);
          buffer = fs.readFileSync(blobpathChunk);
          buffer = transform(buffer);
          bytesRead = fs.statSync(blobpathChunk).size;
          totalBytesRead += bytesRead;
          next = () => merge(i + 1);
          fs.safeAppendFileSync(blobpathOut, buffer);
        }
      } catch (reason) {
        err = reason instanceof Error ? reason : new Error(`${reason}`);
      }
      callback(err, {
        index,
        blobpathChunk,
        bytesRead,
        totalBytesRead,
        buffer: buffer || Buffer.from(new Uint8Array(0)),
        next,
      });
    })();
  };

  fs.safeMkdirSync = (folderpath, ...args) => {
    if (typeof folderpath !== 'string') {
      folderpath = folderpath.toString('utf8');
    }
    ;(function mkdir(folderpath, isTop = false) {
      let parentFolderpath = path.dirname(folderpath);
      if (folderpath !== parentFolderpath) {
        if (!fs.existsSync(parentFolderpath))
          mkdir(parentFolderpath);
        if (!isTop || !fs.existsSync(folderpath))
          fs.mkdirSync(folderpath, ...args);
      }
    })(folderpath, true);
    return undefined;
  };
  fs.safeWriteFileSync = (file, ...args) => {
    if (typeof file !== 'number') {
      file = file.toString();
      let folderpath = path.dirname(file);
      fs.safeMkdirSync(folderpath);
    }
    fs.writeFileSync(file, ...args);
  };
  fs.safeAppendFileSync = (file, ...args) => {
    if (typeof file !== 'number') {
      file = file.toString();
      let folderpath = path.dirname(file);
      fs.safeMkdirSync(folderpath);
    }
    fs.appendFileSync(file, ...args);
  };

  return fs;
}

export = extend;