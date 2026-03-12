/** sha256sum: a2e3e59d97c7822a25a695d2ab56a3cc04879bf841ce40b8a45bc09c8a286a13 */

let C = require('./local-deps/crypto-js');
let fs = require('fs');
let path = require('path');
let {computeFolderChecksumSha256} = require('./local-deps/checksum');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @param {typeof verifySha256sum} verifySha256sum */
function updateChecksum(verifySha256sum) {
  verifySha256sum(__filename);

  saveChecksum(thisDir('packages/node-ts'));
  saveChecksum(thisDir('packages/signature-ts'));
  saveChecksum(thisDir('packages/core-ts'));
  saveChecksum(thisDir('packages/core-ts-remastered'));
  saveChecksum(thisDir('packages/rd-parse-ts'));
  saveChecksum(thisDir('packages/rd-parse-ts-remastered'));
  saveChecksum(thisDir('packages/unit-test-ts'));
  saveChecksum(thisDir('local-deps'));
  //saveChecksum(thisDir('deps'));
  saveChecksum(thisDir('apps/ethereum'));
  saveChecksum(thisDir('apps/ethereum-raw'));
}

/** @param {string} folderpath */
function saveChecksum(folderpath, ignoreNodeModules = true) {
  let checksum = (
    computeFolderChecksumSha256(folderpath, filepath => {
      let filename = path.basename(filepath);
      let ignoredFilenames = ['.checksum', 'install.js', 'uninstall.js', 'symlink'];
      return ignoredFilenames.every(_ => _ !== filename) && !(ignoreNodeModules && filename === 'node_modules');
    }).toString('hex')
  );
  fs.writeFileSync(path.join(folderpath, '.checksum'), checksum);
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