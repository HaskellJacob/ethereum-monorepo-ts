/** sha256sum: 2f350b6687245df45abef62093e2b7da064ba6616c86df373bee4cc011a88122 */

let fs = require('fs');
let path = require('path');
let {removeFileSync} = require('../../local-deps/fs');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @type {import('./uninstall').Uninstall} */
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
};