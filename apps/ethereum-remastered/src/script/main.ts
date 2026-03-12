import * as ethers from 'ethers'
import '@jacob-haskell-curry/ethereum/JsonRpcProvider/polyfill'

let jsonRpcUrl = 'https://public-en-cypress.klaytn.net';
let addressContract = '0xcee8faf64bb97a73bb51e115aa89c17ffa8dd167';
let currentBlock = 151252840;
let eventSignature = 'Transfer(address,address,uint256)';
let eventTopic = ethers.utils.id(eventSignature);
let abi = JSON.stringify([
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "name": "from",
        "type": "address"
      },
      {
        "indexed": true,
        "name": "to",
        "type": "address"
      },
      {
        "indexed": false,
        "name": "punkIndex",
        "type": "uint256"
      }
    ],
    "name": "Transfer",
    "type": "event"
  }
]);
let abiInterface = new ethers.utils.Interface(abi);

let rpcProvider = new ethers.providers.JsonRpcProvider(jsonRpcUrl);

function f0() {
  rpcProvider.getLogs({
    address: addressContract,
    topics: [eventTopic],
    fromBlock: currentBlock - 1,
    toBlock: currentBlock,
  })
    .then(logs => {
      console.log(logs);
      logs.forEach(log => {
        let parsedLog = abiInterface.parseLog(log);
        console.log(parsedLog);
      })
    })
    .then(() => console.log({eventTopic}))
}
function f1() {
  rpcProvider.pollLogs({
    address: addressContract,
    topics: [eventTopic],
    fromBlock: currentBlock - 1,
    blockStep: 20,
    onLoop: (block, next) => {
      console.log(`onLoop ${block}`);
      next();
    },
    onBlockBoundary: (block, next) => {
      console.log(`onBlockBoundary ${block}`);
      new Promise(r => setTimeout(r, 5e3)).then(next);
    },
    onFindLogs: (err, logs, block, next, resolve, reject) => {
      console.log({block, logs: logs.length});
      new Promise(r => setTimeout(r, 5e3)).then(next);
    }
  })
}

f1();