/** sha256sum: 585e12685e77d2d1470b526cc3793ac5518f650a85e76b17a3dc370dc1cb29a9 */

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
  fs.mkdirSync(thisDir('symlink'));
  fs.symlinkSync(thisDir("../../deps"), thisDir("symlink/deps"));
  fs.symlinkSync(thisDir("../../packages"), thisDir("symlink/packages"));
  fs.symlinkSync(thisDir("../../node_modules"), thisDir("symlink/node_modules"));

  fs.symlinkSync(thisDir("symlink/node_modules/.bin"), thisDir("node_modules/.bin"));
  fs.symlinkSync(thisDir("symlink/deps/rimraf-3.0.2/node_modules/rimraf"), thisDir("node_modules/rimraf"));

  fs.symlinkSync(thisDir("symlink/packages/core-ts-remastered/dist"), thisDir("node_modules/@packages/core"));
  fs.symlinkSync(thisDir("symlink/packages/rd-parse-ts/dist"), thisDir("node_modules/@packages/rd-parse"));
  
  fs.symlinkSync(thisDir("dist"), thisDir("node_modules/lib"));
};