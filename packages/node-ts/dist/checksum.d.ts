/// <reference types="node" />
import * as fs from 'fs';
declare let computeBlobChecksumSha256: (blobpath: fs.PathLike) => Buffer;
declare let computeFolderChecksumSha256: (folderpath: fs.PathLike, filterPredicate?: (filepath: fs.PathLike) => boolean) => Buffer;
declare let computeFileChecksumSha256: (filepath: fs.PathLike, filterPredicate?: (filepath: fs.PathLike) => boolean) => Buffer;
export { computeBlobChecksumSha256, computeFolderChecksumSha256, computeFileChecksumSha256, };
