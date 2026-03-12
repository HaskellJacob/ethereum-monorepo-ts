/** sha256sum: af066d4053afb6c05ae24a2054849774e5c844f168bc1e579f8c2539a284eb2c */

let C = require('./local-deps/crypto-js');
let fs = require('fs');
let path = require('path');
let {computeFolderChecksumSha256} = require('./local-deps/checksum');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @type {import('./types').VerifyChecksum} */
function verifyChecksum(verifySha256sum) {
  verifySha256sum(__filename);

  /** @type {Error[]} */
  let errors = [];

  errors.push(...validate(thisDir('apps/ethereum')));
  errors.push(...validate(thisDir('apps/ethereum-raw')));
  
  errors.push(...validate(thisDir('packages/node-ts')));
  errors.push(...validate(thisDir('packages/signature-ts')));
  errors.push(...validate(thisDir('packages/core-ts')));
  errors.push(...validate(thisDir('packages/core-ts-remastered')));
  errors.push(...validate(thisDir('packages/rd-parse-ts')));
  errors.push(...validate(thisDir('packages/rd-parse-ts-remastered')));
  errors.push(...validate(thisDir('packages/unit-test-ts')));
  errors.push(...validate(thisDir('local-deps')));
  //errors.push(...validate(thisDir('deps')));

  if (errors.length > 0) {
    errors.forEach(error => {
      console.error(error.message);
    })
    throw new Error('This project has been updated.');
  }
}

/** 
 * @param {string} folderpath 
 * @returns {Error[]}
 */
function validate(folderpath, ignoreNodeModules = true) {
  let checksum = (
    computeFolderChecksumSha256(folderpath, filepath => {
      let filename = path.basename(filepath);
      let ignoredFilenames = ['.checksum', 'install.js', 'uninstall.js', 'symlink'];
      return ignoredFilenames.every(_ => _ !== filename) && !(ignoreNodeModules && filename === 'node_modules');
    }).toString('hex')
  );
  let validChecksum = fs.readFileSync(path.join(folderpath, '.checksum')).toString();
  if (checksum !== validChecksum) {
    return [new Error(`The folder "${folderpath}" has been updated recently.`)]; 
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