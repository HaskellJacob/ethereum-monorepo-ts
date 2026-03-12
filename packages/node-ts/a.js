let C = require('crypto-js');
let fs = require('fs');
let {computeFileChecksumSha256} = require('./dist/checksum');

let blobpath = 'sha256sum.js';
let hexString = fs.readFileSync(blobpath).toString('hex');

let words = [];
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
let checksum0 = C.SHA256(C.enc.Hex.parse(hexString)).toString();
let checksum1 = computeFileChecksumSha256(blobpath).toString('hex');
let checksum2 = computeFileChecksumSha256("D:\\rootfs\\git\\h\\buffer\\cryptosx-ts\\ddd").toString('hex');

console.log({checksum, checksum0, checksum1, checksum2});