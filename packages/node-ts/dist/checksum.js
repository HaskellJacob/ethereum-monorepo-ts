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
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeFileChecksumSha256 = exports.computeFolderChecksumSha256 = exports.computeBlobChecksumSha256 = void 0;
var fs = __importStar(require("fs"));
var path = __importStar(require("path"));
var C = __importStar(require("../../../local-deps/crypto-js"));
var computeBlobChecksumSha256 = (function (blobpath) {
    var hexString = fs.readFileSync(blobpath).toString('hex');
    var words = [];
    for (var i = 0, n = hexString.length; i < n; i += 8) {
        var hex = hexString.slice(i, i + 8);
        while (hex.length < 8) {
            hex = "".concat(hex, "0");
        }
        words.push(hex.split('').reduce(function (acc, hex) { return ((acc << 4) | Number("0x".concat(hex))); }, 0));
    }
    var checksum = C.SHA256(C.lib.WordArray.create(words, hexString.length >> 1)).toString();
    return Buffer.from(checksum, 'hex');
});
exports.computeBlobChecksumSha256 = computeBlobChecksumSha256;
exports.computeBlobChecksumSha256 = computeBlobChecksumSha256 = function (blobpath) { return (Buffer.from(C.SHA256(C.enc.Hex.parse(fs.readFileSync(blobpath).toString('hex'))).toString(), 'hex')); };
var computeFolderChecksumSha256 = (function (folderpath, filterPredicate) {
    if (filterPredicate === void 0) { filterPredicate = function () { return true; }; }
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
    var checksum = (fs.readdirSync(folderpath).reduce(function (checksums, filename) {
        var filepath = path.join(folderpath.toString(), filename);
        var stats = fs.lstatSync(filepath);
        if (stats.isSymbolicLink()) {
            return checksums;
        }
        else if (stats.isFile()) {
            if (filterPredicate(filepath)) {
                checksums.push(computeBlobChecksumSha256(filepath).toString('hex'));
            }
        }
        else if (stats.isDirectory()) {
            if (filterPredicate(filepath)) {
                checksums.push(computeFolderChecksumSha256(filepath).toString('hex'));
            }
        }
        else {
            throw new Error('An unexpected file type is encountered.');
        }
        return checksums;
    }, [])
        .sort(function (a, b) { return a.localeCompare(b); })
        .join(''));
    return Buffer.from(C.SHA256(C.enc.Hex.parse(checksum)).toString(), 'hex');
});
exports.computeFolderChecksumSha256 = computeFolderChecksumSha256;
var computeFileChecksumSha256 = (function (filepath, filterPredicate) {
    if (fs.existsSync(filepath)) {
        var stats = fs.lstatSync(filepath);
        if (stats.isSymbolicLink()) {
            throw new Error('A symlink has no checksum.');
        }
        else if (stats.isFile()) {
            return computeBlobChecksumSha256(filepath);
        }
        else if (stats.isDirectory()) {
            return computeFolderChecksumSha256(filepath, filterPredicate);
        }
        else {
            throw new Error('An unexpected file type is encountered.');
        }
    }
    throw new Error("The file \"".concat(filepath, "\" doesn't exist."));
});
exports.computeFileChecksumSha256 = computeFileChecksumSha256;
