"use strict";
/** sha256sum: 84135307fb15668939da4b4ee8abc8a77cbb62b21bd255aee0de5e1a56781996 */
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
exports._verifySha256sum = exports.verifySha256sum = exports.removeFileSync = void 0;
var fs = __importStar(require("fs"));
var path = __importStar(require("path"));
var C = __importStar(require("../../../local-deps/crypto-js"));
var removeFileSync = (function (filepath) {
    if (true || fs.existsSync(filepath)) {
        var stats = fs.lstatSync(filepath);
        if (stats.isSymbolicLink() || stats.isFile()) {
            fs.unlinkSync(filepath);
        }
        else if (stats.isDirectory()) {
            var childFilepaths = fs.readdirSync(filepath).map(function (filename) { return path.join(filepath.toString(), filename); });
            childFilepaths.forEach(function (filepath) {
                removeFileSync(filepath);
            });
            fs.rmdirSync(filepath);
        }
        else {
            throw new Error('An unexpected file type is encountered.');
        }
    }
    else {
        throw new Error("The file \"".concat(filepath, "\" doesn't exist."));
    }
});
exports.removeFileSync = removeFileSync;
exports.removeFileSync = removeFileSync = (function (removeFileSync) { return ((function () {
    verifySha256sum(__filename);
    return removeFileSync;
})()); })(removeFileSync);
function verifySha256sum(__filename) {
    var blobpathThis = __filename;
    var blobDataUTF8 = fs.readFileSync(blobpathThis, { encoding: 'utf8' });
    var blobDataLines = blobDataUTF8.split('\n');
    if (blobDataLines.length < 2) {
        throw new Error("The file \"".concat(blobpathThis, "\" is invalid."));
    }
    var matchSha256sum = blobDataLines[1].match(/\/\*\* sha256sum: (.+) \*\//);
    if (!matchSha256sum) {
        throw new Error('The sha256sum cannot be found.');
    }
    var sha256sum = matchSha256sum[1];
    blobDataUTF8 = blobDataLines.slice(2).join('\n');
    var computedSha256sum = C.SHA256(blobDataUTF8).toString();
    console.log({ blobpathThis: blobpathThis, sha256sum: sha256sum, computedSha256sum: computedSha256sum });
    if (sha256sum !== computedSha256sum) {
        throw new Error("The file \"".concat(blobpathThis, "\" has been modified recently. Please update its sha256sum."));
    }
}
exports.verifySha256sum = verifySha256sum;
function _verifySha256sum() {
    verifySha256sum(__filename);
}
exports._verifySha256sum = _verifySha256sum;
