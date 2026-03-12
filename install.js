/** sha256sum: aa832b4881ac1947ac33bd0944bec45316d2118ff630a769389d8a5d565454ac */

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

  if (fs.existsSync(thisDir('node_modules'))) {
    removeFileSync(thisDir('node_modules'));
  }
  fs.mkdirSync(thisDir('node_modules'));
  fs.mkdirSync(thisDir('node_modules/.bin'));
  fs.mkdirSync(thisDir('node_modules/@types'));
  fs.mkdirSync(thisDir('node_modules/@typechain'));

  fs.symlinkSync(thisDir("deps/types'node-14.14.31/node_modules/@types/node"), thisDir("node_modules/@types/node"));
  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/rimraf"), thisDir("node_modules/rimraf"));
  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/.bin/rimraf.cmd"), thisDir("node_modules/.bin/rimraf.cmd"));
  fs.symlinkSync(thisDir("deps/rimraf-3.0.2/node_modules/.bin/rimraf"), thisDir("node_modules/.bin/rimraf"));

  fs.symlinkSync(thisDir("deps/big-integer-1.6.51/node_modules/big-integer"), thisDir("node_modules/big-integer"));
  fs.symlinkSync(thisDir("deps/bignumber.js-9.0.2/node_modules/bignumber.js"), thisDir("node_modules/bignumber.js"));
  fs.symlinkSync(thisDir("deps/crypto-js-4.1.1/node_modules/crypto-js"), thisDir("node_modules/crypto-js"));
  fs.symlinkSync(thisDir("deps/types'crypto-js-4.1.1/node_modules/@types/crypto-js"), thisDir("node_modules/@types/crypto-js"));
  fs.symlinkSync(thisDir("deps/yaml-2.1.1/node_modules/yaml"), thisDir("node_modules/yaml"));
  
  fs.symlinkSync(thisDir("deps/node-fetch-2.6.6/node_modules/node-fetch"), thisDir("node_modules/node-fetch"));
  fs.symlinkSync(thisDir("deps/types'node-fetch-2.5.12/node_modules/@types/node-fetch"), thisDir("node_modules/@types/node-fetch"));
  fs.symlinkSync(thisDir("deps/express-4.17.1/node_modules/express"), thisDir("node_modules/express"));
  fs.symlinkSync(thisDir("deps/types'express-4.17.13/node_modules/@types/express"), thisDir("node_modules/@types/express"));
  fs.symlinkSync(thisDir("deps/types'express-4.17.13/node_modules/@types/express-serve-static-core"), thisDir("node_modules/@types/express-serve-static-core"));
  fs.symlinkSync(thisDir("deps/types'express-4.17.13/node_modules/@types/qs"), thisDir("node_modules/@types/qs"));

  fs.symlinkSync(thisDir("deps/ws-8.2.3/node_modules/ws"), thisDir("node_modules/ws"));
  fs.symlinkSync(thisDir("deps/types'ws-8.2.0/node_modules/@types/ws"), thisDir("node_modules/@types/ws"));
  
  fs.symlinkSync(thisDir("deps/rlp-3.0.0/node_modules/rlp"), thisDir("node_modules/rlp"));
  fs.symlinkSync(thisDir("deps/ethers-5.4.1/node_modules/ethers"), thisDir("node_modules/ethers"));
  fs.symlinkSync(thisDir("deps/ethers-5.4.1/node_modules/@ethersproject"), thisDir("node_modules/@ethersproject"));
  fs.symlinkSync(thisDir("deps/elliptic-6.5.4/node_modules/elliptic"), thisDir("node_modules/elliptic"));
  fs.symlinkSync(thisDir("deps/elliptic-6.5.4/node_modules/bn.js"), thisDir("node_modules/bn.js"));
  fs.symlinkSync(thisDir("deps/types'elliptic-6.4.14/node_modules/@types/elliptic"), thisDir("node_modules/@types/elliptic"));
  fs.symlinkSync(thisDir("deps/types'elliptic-6.4.14/node_modules/@types/bn.js"), thisDir("node_modules/@types/bn.js"));
  fs.symlinkSync(thisDir("deps/typechain-4.0.3/node_modules/typechain"), thisDir("node_modules/typechain"));
  fs.symlinkSync(thisDir("deps/typechain-4.0.3/node_modules/.bin/typechain.cmd"), thisDir("node_modules/.bin/typechain.cmd"));
  fs.symlinkSync(thisDir("deps/typechain-4.0.3/node_modules/.bin/typechain"), thisDir("node_modules/.bin/typechain"));
  fs.symlinkSync(thisDir("deps/typechain'ethers-v5-6.0.5/node_modules/@typechain/ethers-v5"), thisDir("node_modules/@typechain/ethers-v5"));
  
  fs.symlinkSync(thisDir("deps/mathjs.11.12.0/node_modules/mathjs"), thisDir("node_modules/mathjs"));
  fs.symlinkSync(thisDir("deps/blakejs-1.2.1/node_modules/blakejs"), thisDir("node_modules/blakejs"));
  fs.symlinkSync(thisDir("deps/seedrandom-3.0.5/node_modules/seedrandom"), thisDir("node_modules/seedrandom"));
  fs.symlinkSync(thisDir("deps/types'seedrandom-3.0.5/node_modules/@types/seedrandom"), thisDir("node_modules/@types/seedrandom"));
  fs.symlinkSync(thisDir("deps/tweetnacl-1.0.3/node_modules/tweetnacl"), thisDir("node_modules/tweetnacl"));
  fs.symlinkSync(thisDir("deps/js-polyfill/dist"), thisDir("node_modules/js-polyfill"));
  fs.symlinkSync(thisDir("deps/tweetnacl-sealedbox/dist"), thisDir("node_modules/tweetnacl-sealedbox"));
  
  fs.symlinkSync(thisDir("deps/emn178/lib"), thisDir("node_modules/emn178"));
  
  require('./packages/core-ts/install')(verifySha256sum);
  require('./packages/core-ts-remastered/install')(verifySha256sum);
  require('./packages/rd-parse-ts/install')(verifySha256sum);
  require('./packages/rd-parse-ts-remastered/install')(verifySha256sum);
  require('./apps/ethereum/install')(verifySha256sum);
  require('./apps/ethereum-raw/install')(verifySha256sum);
  require('./apps/ethereum-remastered/install')(verifySha256sum);
  require('./apps/ws-server/install')(verifySha256sum);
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