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
exports.open = exports.seal = exports.genNonce = exports.overheadLength = void 0;
const nacl = __importStar(require("tweetnacl"));
const blakejs_1 = require("blakejs");
require("js-polyfill");
let overheadLength = nacl.box.publicKeyLength + nacl.box.overheadLength;
exports.overheadLength = overheadLength;
let genNonce;
exports.genNonce = genNonce;
exports.genNonce = genNonce = (ephemeralPublicKey, recipientPublicKey) => ((0, blakejs_1.blake2b)(new Uint8Array(0).concat(ephemeralPublicKey, recipientPublicKey), undefined, nacl.box.nonceLength));
let seal;
exports.seal = seal;
exports.seal = seal = (message, recipientPublicKey) => {
    let ciphertext = new Uint8Array(overheadLength + message.length);
    let ephemeralKey = nacl.box.keyPair();
    let offset = 0;
    ciphertext.set(ephemeralKey.publicKey, offset);
    offset += ephemeralKey.publicKey.length;
    let nonce = genNonce(ephemeralKey.publicKey, recipientPublicKey);
    let innerCiphertext = nacl.box(message, nonce, recipientPublicKey, ephemeralKey.secretKey);
    ciphertext.set(innerCiphertext, offset);
    return ciphertext;
};
let open;
exports.open = open;
exports.open = open = (ciphertext, recipientSecretKey, recipientPublicKey = nacl.box.keyPair.fromSecretKey(recipientSecretKey).publicKey) => {
    let ephemeralPublicKey = ciphertext.subarray(0, nacl.box.publicKeyLength);
    let innerCiphertext = ciphertext.subarray(nacl.box.publicKeyLength);
    let nonce = genNonce(ephemeralPublicKey, recipientPublicKey);
    return nacl.box.open(innerCiphertext, nonce, ephemeralPublicKey, recipientSecretKey);
};
