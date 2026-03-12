/** sha256sum: 71550297e3ff4c0812996e88388e145e8b0369efeddb46fe31695402dfdbc1b7 */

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
  fs.symlinkSync(thisDir("../../deps"), thisDir("deps"));

  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/.bin"), thisDir("node_modules/.bin"));
  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/rimraf"), thisDir("node_modules/rimraf"));
  fs.symlinkSync(thisDir("symlink/packages/core-ts/dist"), thisDir("node_modules/@packages/core"));
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/lib"));
};