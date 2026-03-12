/** sha256sum: d428f1ace767ccff567f5c2ec57cb840382fefcfe65b52bc848fe9937edbcdb7 */

let C = require('./local-deps/crypto-js');
let fs = require('fs');
let path = require('path');
let {computeBlobChecksumSha256} = require('./local-deps/checksum');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @type {import('./types').VerifyChecksum} */
function verifyChecksum(verifySha256sum) {
  verifySha256sum(__filename);

  /** @type {Error[]} */
  let errors = [];
  errors.push(...validate(thisDir('install.js')));
  errors.push(...validate(thisDir('types.d.ts')));
  errors.push(...validate(thisDir('uninstall.js')));
  errors.push(...validate(thisDir('update-checksum.js')));
  errors.push(...validate(thisDir('verify-checksum.js')));
  errors.push(...validate(thisDir('verify-command-checksum.js')));
  errors.push(...validate(thisDir('update-command-checksum.js')));
  if (errors.length > 0) {
    errors.forEach(error => {
      console.error(error.message);
    })
    throw new Error('This project has been updated.');
  }
}

/** 
 * @param {string} blobpath 
 * @returns {Error[]}
 */
function validate(blobpath) {
  let checksum = computeBlobChecksumSha256(blobpath).toString('hex');
  let validChecksum = fs.readFileSync(path.join(path.dirname(blobpath), '.checksum', `.checksum.${path.basename(blobpath)}`)).toString();
  if (checksum !== validChecksum) {
    return [new Error(`The folder "${blobpath}" has been updated recently.`)]; 
  }
  return [];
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
  verifyChecksum(verifySha256sum);
  console.log('This project has not been updated.')
} catch (err) {
  if (err instanceof Error) {
  } else {
    err = new Error('An unexpected error occurs');
  }
  console.error(err.message);
}