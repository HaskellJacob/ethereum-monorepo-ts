/** sha256sum: 1d88e670f03b297ac3b1016db013674abbc3d58bbb8bcab0f7bef8612ed66e94 */

let fs = require('fs');
let path = require('path');
let {removeFileSync} = require('../../local-deps/fs');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @type {import('./install').Install} */
module.exports = function (verifySha256sum) {
  verifySha256sum(__filename);

  if (fs.existsSync(thisDir('node_modules'))) {
    removeFileSync(thisDir('node_modules'));
  }
  if (fs.existsSync(thisDir('symlink'))) {
    removeFileSync(thisDir('symlink'));
  }
  if (fs.existsSync(thisDir('deps'))) {
    fs.unlinkSync(thisDir('deps'));
  }
  fs.mkdirSync(thisDir('node_modules'));
  fs.mkdirSync(thisDir('node_modules/@packages'));
  fs.mkdirSync(thisDir('node_modules/@app'));
  fs.mkdirSync(thisDir('node_modules/@local'));
  fs.mkdirSync(thisDir('node_modules/@typechain'));
  fs.mkdirSync(thisDir('node_modules/@solidity'));
  fs.mkdirSync(thisDir('symlink'));
  fs.symlinkSync(thisDir("../../deps"), thisDir("symlink/deps"));
  fs.symlinkSync(thisDir("../../packages"), thisDir("symlink/packages"));
  fs.symlinkSync(thisDir("../../node_modules"), thisDir("symlink/node_modules"));

  fs.symlinkSync(thisDir("symlink/node_modules/.bin"), thisDir("node_modules/.bin"));
  fs.symlinkSync(thisDir("symlink/deps/rimraf-3.0.2/node_modules/rimraf"), thisDir("node_modules/rimraf"));
  fs.symlinkSync(thisDir("symlink/deps/typechain-4.0.3/node_modules/typechain"), thisDir("node_modules/typechain"));
  fs.symlinkSync(thisDir("symlink/deps/typechain'ethers-v5-6.0.5/node_modules/@typechain/ethers-v5"), thisDir("node_modules/@typechain/ethers-v5"));
  
  fs.symlinkSync(thisDir("config/dist"), thisDir("node_modules/@local/config"));
  fs.symlinkSync(thisDir("solidity/erc1155/dist"), thisDir("node_modules/@solidity/erc1155"));
  fs.symlinkSync(thisDir("solidity/erc721/dist"), thisDir("node_modules/@solidity/erc721"));
  fs.symlinkSync(thisDir("solidity/openzeppelin-4.2.0/dist"), thisDir("node_modules/@solidity/openzeppelin"));
  fs.symlinkSync(thisDir("solidity/zeroex-token/dist"), thisDir("node_modules/@solidity/zeroex-token"));
  fs.symlinkSync(thisDir("solidity/whitelist-minimal/dist"), thisDir("node_modules/@solidity/whitelist-minimal"));
  fs.symlinkSync(thisDir("solidity/bytecode/dist"), thisDir("node_modules/@solidity/bytecode"));
  fs.symlinkSync(thisDir("solidity/universal-token/dist"), thisDir("node_modules/@solidity/universal-token"));
  fs.symlinkSync(thisDir("solidity/polymath-core/dist"), thisDir("node_modules/@solidity/polymath-core"));
  fs.symlinkSync(thisDir("solidity/polymath-token/dist"), thisDir("node_modules/@solidity/polymath-token"));

  fs.symlinkSync(thisDir("symlink/packages/signature-ts/dist"), thisDir("node_modules/@packages/signature"));
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/@app/this"));
};