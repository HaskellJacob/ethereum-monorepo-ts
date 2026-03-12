/** sha256sum: 429b062f41a945021656c95deef646cc7952da5aa47ec26f45730d598639ebb8 */

let C = require('./local-deps/crypto-js');
let fs = require('fs');
let path = require('path');
let {computeBlobChecksumSha256} = require('./local-deps/checksum');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @param {typeof verifySha256sum} verifySha256sum */
function updateChecksum(verifySha256sum) {
  verifySha256sum(__filename);

  saveChecksum(thisDir('install.js'));
  saveChecksum(thisDir('types.d.ts'));
  saveChecksum(thisDir('uninstall.js'));
  saveChecksum(thisDir('update-checksum.js'));
  saveChecksum(thisDir('verify-checksum.js'));
  saveChecksum(thisDir('verify-command-checksum.js'));
  saveChecksum(thisDir('update-command-checksum.js'));
}

/** 
 * @param {string} blobpath 
 */
function saveChecksum(blobpath) {
  let checksum = computeBlobChecksumSha256(blobpath).toString('hex');
  let folderpath = path.join(path.dirname(blobpath), '.checksum');
  if (!fs.existsSync(folderpath)) {
    fs.mkdirSync(folderpath);
  }
  fs.writeFileSync(path.join(folderpath, `.checksum.${path.basename(blobpath)}`), checksum);
}

/** @type {import('./types').VerifySha256sum} */
function verifySha256sum(__filename) {
  let blobpathThis = __filename;

  let blobDataUTF8 = fs.readFileSync(blobpathThis, {encoding: 'utf8'});
  let blobDataLines = blobDataUTF8.split('\n');
  if (blobDataLines.length < 1) {
    throw new Error(`The file "${blobpathThis}" is invalid.`);
  }
  let matchSha256sum = blobDataLines[0].match(/\/\*\* sha256sum: (.+) \*\//);
  if (!matchSha256sum) {
    throw new Error('Sha256sum cannot be found.');
  }
  let sha256sum = matchSha256sum[1];

  blobDataUTF8 = blobDataLines.slice(1).join('\n');
  let computedSha256sum = C.SHA256(blobDataUTF8).toString();

  console.log({blobpathThis, sha256sum, computedSha256sum});
  if (sha256sum !== computedSha256sum) {
    throw new Error(`The file "${blobpathThis}" has been modified recently. Please update its sha256sum.`);
  }
}

try {
  updateChecksum(verifySha256sum);
} catch (err) {
  if (err instanceof Error) {
  } else {
    err = new Error('An unexpected error occurs');
  }
  console.error(err.message);
}