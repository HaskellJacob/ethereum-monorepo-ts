/** sha256sum: 8cab1ecfdf82ac3f73cf83ec0d874caed889c3b4eb5cb138b8b60e652291ee3f */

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
  if (fs.existsSync(thisDir('deps'))) {
    fs.unlinkSync(thisDir('deps'));
  }
  if (fs.existsSync(thisDir('symlink'))) {
    removeFileSync(thisDir('symlink'));
  }

  fs.mkdirSync(thisDir('symlink'));
  fs.symlinkSync(thisDir("../../packages"), thisDir("symlink/packages"));
  fs.mkdirSync(thisDir('node_modules'));
  fs.mkdirSync(thisDir('node_modules/@packages'));
  fs.mkdirSync(thisDir('node_modules/@jacob-haskell-curry'));
  fs.symlinkSync(thisDir("../../deps"), thisDir("deps"));

  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/.bin"), thisDir("node_modules/.bin"));
  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/rimraf"), thisDir("node_modules/rimraf"));
  fs.symlinkSync(thisDir("symlink/packages/unit-test-ts/dist"), thisDir("node_modules/@packages/unit-test"));
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/lib"));
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/@jacob-haskell-curry/core"));
};