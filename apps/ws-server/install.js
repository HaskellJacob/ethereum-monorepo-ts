/** sha256sum: 3a9fe755f7b6656ef372b0b8a82519c4b24ba295ae29ee7ed3d56f1c4adcb59f */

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
  fs.mkdirSync(thisDir('node_modules/@jacob-haskell-curry'));
  fs.mkdirSync(thisDir('node_modules/@solidity'));
  fs.mkdirSync(thisDir('node_modules/@local'));
  fs.mkdirSync(thisDir('symlink'));
  fs.symlinkSync(thisDir("../../deps"), thisDir("symlink/deps"));
  fs.symlinkSync(thisDir("../../packages"), thisDir("symlink/packages"));
  fs.symlinkSync(thisDir("../../node_modules"), thisDir("symlink/node_modules"));

  fs.symlinkSync(thisDir("symlink/node_modules/.bin"), thisDir("node_modules/.bin"));
  fs.symlinkSync(thisDir("symlink/deps/rimraf-3.0.2/node_modules/rimraf"), thisDir("node_modules/rimraf"));

  fs.symlinkSync(thisDir("symlink/packages/core-ts-remastered/dist"), thisDir("node_modules/@jacob-haskell-curry/core"));
  
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/lib"));
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/@jacob-haskell-curry/ethereum"));
  fs.symlinkSync(thisDir("solidity/deposit-key/dist"), thisDir("node_modules/@solidity/deposit-key"));
  fs.symlinkSync(thisDir("solidity/erc20/dist"), thisDir("node_modules/@solidity/erc20"));
  fs.symlinkSync(thisDir("config/dist"), thisDir("node_modules/@local/config"));
};