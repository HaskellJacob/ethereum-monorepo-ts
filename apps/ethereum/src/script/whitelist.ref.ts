import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {encodeHex, decodeHex} from '../util/encode'
import '../polyfill/Uint8Array'
import {BatchSequence} from '../util/BatchSequence'

let abi = new ethers.utils.AbiCoder;

let blobnameConfig = 'conf/whitelist.json';
let blobnameRoot = '.root';

class Filepath {
  filepath: string;
  constructor(filepath: string) {
    this.filepath = filepath;
  }
  isEqual(other: Filepath): boolean {
    return path.relative(this.filepath, other.filepath).indexOf('..') == -1;
  }
  isRoot(): boolean {
    return this.isEqual(this.parent());
  }
  parent(): Filepath {
    return new Filepath(path.dirname(this.filepath));
  }
  list(): Filepath[] {
    if (fs.statSync(this.filepath).isDirectory()) {
      return fs.readdirSync(this.filepath).map(blobname => new Filepath(path.join(this.filepath, blobname)));
    }
    throw new Error('A directory is required.');
  }
  contains(blobnameChild: string): boolean {
    if (fs.statSync(this.filepath).isDirectory()) {
      let children = this.list();
      let child = new Filepath(path.join(this.filepath, blobnameChild));
      let contains = false;
      for (let i = 0, n = children.length; i ^ n; i++) {
        if (children[i].isEqual(child)) {
          contains = true;
          break;
        }
      }
      return contains;
    }
    throw new Error('A directory is required.');
  }
}

let folderpathRoot = (function () {
  let a = new Filepath(__dirname);
  while (!a.isRoot() && !a.contains(blobnameRoot)) {
    a = a.parent();
  }
  return a.filepath;
})();

interface Config {
  rpcProviderUrl: string;
  privateKeySender: string;
  signerSender: ethers.Wallet;
  addressToken: string;
  minConfirmationCount: number;
  minBatchSize: number;
  maxBatchSize: number;
}
let config = (function () {
  let blobpathConfig = path.join(folderpathRoot, blobnameConfig);
  let a = fs.readFileSync(blobpathConfig).toString('utf8');
  let b = {} as Config;
  try {
    try {
      b = JSON.parse(a);
    } catch (err) {
      throw new Error(`The config file "${blobpathConfig}" has to be json-compliant.`);
    }
    if (typeof b.rpcProviderUrl !== 'string')
      throw new Error(`The parametet 'rpcProviderUrl' is not found.`);
    if (typeof b.privateKeySender !== 'string')
      throw new Error(`The parametet 'privateKeySender' is not found.`);
    if (typeof b.addressToken !== 'string')
      throw new Error(`The parametet 'addressToken' is not found.`);
    if (typeof b.minConfirmationCount !== 'number')
      throw new Error(`The parametet 'minConfirmationCount' is not found.`);
    if (typeof b.minBatchSize !== 'number')
      throw new Error(`The parametet 'minConfirmationCount' is not found.`);
    if (typeof b.maxBatchSize !== 'number')
      throw new Error(`The parametet 'minConfirmationCount' is not found.`);
    try {
      b.signerSender = new ethers.Wallet(b.privateKeySender = b.privateKeySender.replace(/^0x/, ''), new ethers.providers.JsonRpcProvider(b.rpcProviderUrl));
    } catch (err) {
      throw new Error(`The private key 'privateKeySender'="${b.privateKeySender}" is invalid`);
    }
  } catch (err) {
    throw new Error(`The config file "${blobpathConfig}" is invalid. ${err instanceof Error ? err.message : `${err}`}`);
  }
  return b;
})();

console.log({folderpathRoot});

let bytes = (utf8: string): Uint8Array => (
  Buffer.from(utf8, 'utf8')
);

let keccak256 = (data: Uint8Array): Uint8Array => (
  decodeHex(ethers.utils.keccak256(data))
);

let encodeAsFunctionSelector = (functionName: string): Uint8Array => (
  keccak256(bytes(functionName)).subarray(0, 4)
);

let encodeAsFunctionSignature = (functionName: string, args: any[]): Uint8Array => {
  let matchArray = functionName.match(/\((.+)\)/);
  if (matchArray && typeof matchArray[1] === 'string') {
    let types = matchArray[1].split(',');
    return encodeAsFunctionSelector(functionName).concat(
      decodeHex(abi.encode(types, args))
    );
  }
  throw new Error('The function cannot be parsed.');
};

function f() {
  Promise.all([
    config.signerSender.getChainId(),
    config.signerSender.getTransactionCount(),
  ])
    .then(([chainId, nonce]) => (
      config.signerSender.signTransaction({
        nonce,
        to: config.addressToken,
        value: 0,
        chainId,
        gasLimit: 3e5,
        gasPrice: 1e9,
        data: `0x${encodeHex(encodeAsFunctionSignature('whitelist(address)', ['0x335E85277255D14f8742af46eF0955DeC5071d36']))}`,
      })
    ))
    .then(signedTx => config.signerSender.provider.sendTransaction(signedTx))
    .then(txResp => (
      console.log(txResp),
      txResp.wait()
    ))
    .then(console.log);
}

function g() {
  Promise.all([
    config.signerSender.getChainId(),
    config.signerSender.getTransactionCount(),
  ])
    .then(([chainId, nonce]) => (
      config.signerSender.call({
        nonce,
        to: config.addressToken,
        chainId,
        gasLimit: 3e5,
        gasPrice: 1e9,
        data: `0x${encodeHex(encodeAsFunctionSignature('isWhitelisted(address)', ['0x335E85277255D14f8742af46eF0955DeC5071d36']))}`,
      })
    ))
    .then(txResp => (
      console.log(txResp)
    ));
}

class ERC20Whitelistable {
  addressContract: string;
  signer: ethers.Wallet;
  constructor(addressContract: string, signer: ethers.Wallet) {
    this.addressContract = addressContract;
    this.signer = signer;
  }
  whitelist: (addressTarget: string, opts: Omit<ethers.providers.TransactionRequest, 'to' | 'data'>) => Promise<ethers.providers.TransactionResponse> = (
    addressTarget => (
      Promise.all([
        this.signer.getChainId(),
        this.signer.getTransactionCount(),
      ])
        .then(([chainId, nonce]) => (
          this.signer.signTransaction({
            nonce,
            to: this.addressContract,
            value: 0,
            chainId,
            gasLimit: 3e5,
            gasPrice: 1e9,
            data: `0x${encodeHex(encodeAsFunctionSignature('whitelist(address)', [addressTarget]))}`,
          })
        ))
        .then(signedTx => this.signer.provider.sendTransaction(signedTx))
    )
  );
  batchWhitelist: (addresses: string[], opts: Omit<ethers.providers.TransactionRequest, 'to' | 'data'>) => Promise<ethers.providers.TransactionResponse> = (
    addresses => (
      Promise.all([
        this.signer.getChainId(),
        this.signer.getTransactionCount(),
      ])
        .then(([chainId, nonce]) => (
          this.signer.signTransaction({
            nonce,
            to: this.addressContract,
            value: 0,
            chainId,
            gasLimit: 3e5,
            gasPrice: 1e9,
            data: `0x${encodeHex(encodeAsFunctionSignature('batchWhitelist(address[])', [addresses]))}`,
          })
        ))
        .then(signedTx => this.signer.provider.sendTransaction(signedTx))
    )
  );
};

let contract = new ERC20Whitelistable(config.addressToken, config.signerSender);

let whitelist: (typeof contract)['batchWhitelist'] = (
  (addresses: string[], opts) => (
    addresses.length == 1 ?
    contract.whitelist(addresses[0], opts) :
    contract.batchWhitelist(addresses, opts)
  )
);

let whitelistAll: (addresses: string[], batchSizes: number[]) => Promise<void>;
whitelistAll = (addresses, batchSizes) => {
  let promise = Promise.resolve();
  let n = addresses.length;
  let k = n;
  let a = 0;
  for (let j = 0; j ^ batchSizes.length; j++) {
    let batchSize = batchSizes[j];
    let b = n - (k %= batchSize);
    for (let i = a; i < b; i += batchSize) {
      let currentAddresses = addresses.slice(i, i + batchSize);
      promise = promise.then(() => (
        whitelist(currentAddresses, {})
          .then(txResp => (
            console.log(txResp),
            txResp.wait(config.minConfirmationCount)
          ))
          .then(console.log, console.log)
      ));
    }
    a = b;
  }
  return promise;
};

let checkBatches: (n: number, batchSizes: number[]) => void;
checkBatches = (n, batchSizes) => {
  let k = n;
  let a = 0;
  for (let j = 0; j ^ batchSizes.length; j++) {
    let batchSize = batchSizes[j];
    let b = n - (k %= batchSize);
    for (let i = a; i < b; i += batchSize) {
      console.log([i, i + batchSize])
    }
    a = b;
  }
};
let batchSeq = new BatchSequence(42, [11, 5, 2, 1]);
batchSeq.reduce_0(Promise.resolve(), (promise, batch) => (
  promise.then(() => console.log({batch}))
))
  .then(() => console.log('end'));
//checkBatches(42, [11, 5, 2, 1])

function main() {
  let addresses: string[] = [];
  fs.readFileSync('whitelist.csv', 'utf8').split('\n').forEach(line => {
    let [address] = line.trim().split(',');
    if (typeof address === 'string') {
      addresses.push(address);
    }
  });
  let {minBatchSize, maxBatchSize} = config;
  let n = addresses.length;
  let a = n - (n % maxBatchSize);
  let b = n - ((n - a) % minBatchSize);
  let promise = Promise.resolve();
  for (let i = 0; i < a; i += maxBatchSize) {
    let currentAddresses = addresses.slice(i, i + maxBatchSize);
    promise = promise.then(() => (
      contract.batchWhitelist(currentAddresses, {})
        .then(txResp => (
          console.log(txResp),
          txResp.wait(config.minConfirmationCount)
        ))
        .then(console.log, console.log)
    ));
  }
  for (let i = a; i < b; i += minBatchSize) {
    let currentAddresses = addresses.slice(i, i + minBatchSize);
    promise = promise.then(() => (
      contract.batchWhitelist(currentAddresses, {})
        .then(txResp => (
          console.log(txResp),
          txResp.wait(config.minConfirmationCount)
        ))
        .then(console.log, console.log)
    ));
  }
  for (let i = b; i < n; i++) {
    let currentAddresses = addresses.slice(i, i + 1);
    promise = promise.then(() => (
      contract.whitelist(currentAddresses[0], {})
        .then(txResp => (
          console.log(txResp),
          txResp.wait(config.minConfirmationCount)
        ))
        .then(console.log, console.log)
    ));
  }
  promise = promise.then(() => (
    console.log('end')
  ));
}

//main();