/// <reference types="node" />
import * as fs from 'fs';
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
    let split: ((blobpath: string, chunkBytes: number, folderpath: string, nameChunk: (blobname: string, index: number) => [blobnameChunk: string][0], transform: (buffer: Buffer) => [transformedBuffer: Buffer][0], callback: split.callback) => void);
    let splitRandom: ((blobpath: string, minChunkBytes: number, maxChunkBytes: number, folderpath: string, nameChunk: (blobname: string, index: number) => [blobnameChunk: string][0], transform: (buffer: Buffer) => [transformedBuffer: Buffer][0], callback: split.callback) => void);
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
    let merge: ((blobpathOut: string, folderpath: string, indexChunk: (blobnameChunk: string) => [index: number][0], transform: (buffer: Buffer) => [transformedBuffer: Buffer][0], callback: merge.callback) => void);
    let safeMkdirSync: typeof fs['mkdirSync'];
    let safeWriteFileSync: typeof fs['writeFileSync'];
    let safeAppendFileSync: typeof fs['appendFileSync'];
}
declare let extend: (_: typeof fs) => typeof fs;
export = extend;
