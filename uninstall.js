/** sha256sum: 29da2f4ce0203c8828eb42e0eb1a6a8acf8d9c347d4a1e3525730b18951787f9 */

let C = require('./local-deps/crypto-js');
let fs = require('fs');
let path = require('path');
let {removeFileSync} = require('./local-deps/fs');

/** @param {string} blobpath */
let thisDir = (blobpath) => (
  path.resolve(__dirname, blobpath)
);

/** @type {import('./types').Install} */
let install = (verifySha256sum) => {
  verifySha256sum(__filename);

  if (fs.existsSync(path.join(__dirname, 'node_modules'))) {
    removeFileSync(path.join(__dirname, 'node_modules'));
  }
  
  require('./packages/core-ts/uninstall')(verifySha256sum);
  require('./packages/core-ts-remastered/uninstall')(verifySha256sum);
  require('./packages/rd-parse-ts/uninstall')(verifySha256sum);
  require('./packages/rd-parse-ts-remastered/uninstall')(verifySha256sum);
  require('./apps/ethereum/uninstall')(verifySha256sum);
  require('./apps/ethereum-raw/uninstall')(verifySha256sum);
  require('./apps/ethereum-remastered/uninstall')(verifySha256sum);
  require('./apps/ws-server/uninstall')(verifySha256sum);
};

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
  install(verifySha256sum);
} catch (err) {
  if (err instanceof Error) {
  } else {
    err = new Error('An unexpected error occurs');
  }
  console.error(err.message);
}