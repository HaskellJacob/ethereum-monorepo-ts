import * as fs from 'fs'
import * as path from 'path'
import * as C from '../../../local-deps/crypto-js'

let computeBlobChecksumSha256: (blobpath: fs.PathLike) => Buffer = (
  blobpath => {
    let hexString = fs.readFileSync(blobpath).toString('hex');
    let words: number[] = [];
    for (let i = 0, n = hexString.length; i < n; i += 8) {
      let hex = hexString.slice(i, i + 8);
      while (hex.length < 8) {
        hex = `${hex}0`;
      }
      words.push(
        hex.split('').reduce((acc, hex) => (
          (acc << 4) | Number(`0x${hex}`)
        ), 0)
      );
    }
    let checksum = C.SHA256(C.lib.WordArray.create(words, hexString.length >> 1)).toString();
    return Buffer.from(checksum, 'hex');
  }
);
computeBlobChecksumSha256 = blobpath => (
  Buffer.from(C.SHA256(C.enc.Hex.parse(fs.readFileSync(blobpath).toString('hex'))).toString(), 'hex')
);

let computeFolderChecksumSha256: (folderpath: fs.PathLike, filterPredicate?: (filepath: fs.PathLike) => boolean) => Buffer = (
  (folderpath, filterPredicate = () => true) => {
    /*let checksum = (
      fs.readdirSync(folderpath).reduce((checksum, filename) => {
        let filepath = path.join(folderpath.toString(), filename);
        let stats = fs.lstatSync(filepath);
        if (stats.isSymbolicLink()) {
          return checksum;
        } else if (stats.isFile()) {
          if (filterPredicate(filepath)) {
            checksum = `${checksum}${computeBlobChecksumSha256(filepath).toString('hex')}`;
          }
        } else if (stats.isDirectory()) {
          if (filterPredicate(filepath)) {
            checksum = `${checksum}${computeFolderChecksumSha256(filepath).toString('hex')}`;
          }
        } else {
          throw new Error('An unexpected file type is encountered.');
        }
        return checksum;
      }, '')
    );*/
    let checksum = (
      fs.readdirSync(folderpath).reduce((checksums, filename) => {
        let filepath = path.join(folderpath.toString(), filename);
        let stats = fs.lstatSync(filepath);
        if (stats.isSymbolicLink()) {
          return checksums;
        } else if (stats.isFile()) {
          if (filterPredicate(filepath)) {
            checksums.push(computeBlobChecksumSha256(filepath).toString('hex'));
          }
        } else if (stats.isDirectory()) {
          if (filterPredicate(filepath)) {
            checksums.push(computeFolderChecksumSha256(filepath).toString('hex'));
          }
        } else {
          throw new Error('An unexpected file type is encountered.');
        }
        return checksums;
      }, [] as string[])
        .sort((a, b) => a.localeCompare(b))
        .join('')
    );
    return Buffer.from(C.SHA256(C.enc.Hex.parse(checksum)).toString(), 'hex');
  }
);

let computeFileChecksumSha256: (filepath: fs.PathLike, filterPredicate?: (filepath: fs.PathLike) => boolean) => Buffer = (
  (filepath, filterPredicate) => {
    if (fs.existsSync(filepath)) {
      let stats = fs.lstatSync(filepath);
      if (stats.isSymbolicLink()) {
        throw new Error('A symlink has no checksum.');
      } else if (stats.isFile()) {
        return computeBlobChecksumSha256(filepath);
      } else if (stats.isDirectory()) {
        return computeFolderChecksumSha256(filepath, filterPredicate);
      } else {
        throw new Error('An unexpected file type is encountered.');
      }
    }
    throw new Error(`The file "${filepath}" doesn't exist.`);
  }
);

export {
  computeBlobChecksumSha256,
  computeFolderChecksumSha256,
  computeFileChecksumSha256,
}