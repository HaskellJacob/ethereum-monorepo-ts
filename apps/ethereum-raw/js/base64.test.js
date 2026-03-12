let {Buffer} = require('buffer');
let fs = require('fs');
let base64 = require('./base64.min');
let hex = require('../dist/util/hex');
let utf8 = require('../dist/util/utf8');

let byteslify = buf => hex.decode(hex.encode(buf));

let keystore = byteslify(fs.readFileSync('../credentials/ethereum-keystore.json'));
let base64Keystore = base64.encode(keystore);
console.log({base64Keystore})
//let decodedKeystore = byteslify(Buffer.from(base64Keystore, 'base64'));
let decodedKeystore = base64.decode(base64Keystore);
let utf8DecodedKeystore = utf8.encode(decodedKeystore);

console.log(utf8DecodedKeystore);
fs.writeFileSync('../credentials/unbase64-ethereum-keystore.json', decodedKeystore);