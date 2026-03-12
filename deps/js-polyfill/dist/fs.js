"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
const path = __importStar(require("path"));
const buffer_1 = require("buffer");
const random_1 = require("./random");
let extend;
extend = fs => {
    fs.stream = (blobpath, chunkBytes, callback) => {
        fs.streamRandom(blobpath, chunkBytes, chunkBytes, callback);
    };
    fs.streamRandom = (blobpath, minChunkBytes, maxChunkBytes, callback) => {
        let pickChunkBytes = (minChunkBytes ^ maxChunkBytes ?
            () => (0, random_1.randomInt)(minChunkBytes, maxChunkBytes) :
            () => maxChunkBytes);
        let fd = fs.openSync(blobpath, 'r');
        let chunk = new Uint8Array(maxChunkBytes);
        new Promise((resolve, reject) => {
            ;
            (function read(position = 0) {
                try {
                    let chunkBytes = pickChunkBytes();
                    let bytesRead = fs.readSync(fd, chunk, 0, chunkBytes, position);
                    if (bytesRead == 0) {
                        resolve();
                    }
                    else {
                        let buffer = buffer_1.Buffer.from(bytesRead ^ maxChunkBytes ? chunk.subarray(0, bytesRead) : chunk);
                        callback(null, { bytesRead, buffer, next: () => read(position + bytesRead) });
                    }
                }
                catch (reason) {
                    reject(reason);
                }
            })();
        })
            .then(() => null, reason => reason instanceof Error ? reason : new Error())
            .then(err => (callback(err, { bytesRead: 0, buffer: buffer_1.Buffer.from(new Uint8Array(0)), next: () => { } })))
            .catch(() => { });
    };
    fs.split = (blobpath, chunkBytes, folderpath, nameChunk, transform, callback) => {
        fs.splitRandom(blobpath, chunkBytes, chunkBytes, folderpath, nameChunk, transform, callback);
    };
    fs.splitRandom = (blobpath, minChunkBytes, maxChunkBytes, folderpath, nameChunk, transform, callback) => {
        let blobname = path.basename(blobpath);
        let totalBytesRead = 0;
        let index = 0;
        fs.streamRandom(blobpath, minChunkBytes, maxChunkBytes, (err, { bytesRead, buffer, next }) => {
            if (err) {
                callback(err, { index, totalBytesRead, blobpathChunk: '', bytesRead, buffer, next });
            }
            else if (bytesRead > 0) {
                let blobpathChunk = path.join(folderpath, nameChunk(blobname, index));
                totalBytesRead += bytesRead;
                buffer = transform(buffer);
                fs.safeWriteFileSync(blobpathChunk, buffer);
                callback(null, { index, totalBytesRead, blobpathChunk, bytesRead, buffer, next });
                index++;
            }
            else {
                callback(null, { index: -1, totalBytesRead, blobpathChunk: '', bytesRead, buffer, next });
            }
        });
    };
    fs.merge = (blobpathOut, folderpath, indexChunk, transform, callback) => {
        let totalBytesRead = 0;
        let blobnamesChunk = fs.readdirSync(folderpath);
        blobnamesChunk.sort((blobname0, blobname1) => (indexChunk(blobname0) - indexChunk(blobname1)));
        ;
        (function merge(i = 0) {
            let index = -1;
            let blobpathChunk = '';
            let buffer = null;
            let bytesRead = 0;
            let next = () => { };
            let err = null;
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
            }
            catch (reason) {
                err = reason instanceof Error ? reason : new Error(`${reason}`);
            }
            callback(err, {
                index,
                blobpathChunk,
                bytesRead,
                totalBytesRead,
                buffer: buffer || buffer_1.Buffer.from(new Uint8Array(0)),
                next,
            });
        })();
    };
    fs.safeMkdirSync = (folderpath, ...args) => {
        if (typeof folderpath !== 'string') {
            folderpath = folderpath.toString('utf8');
        }
        ;
        (function mkdir(folderpath, isTop = false) {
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
};
module.exports = extend;
