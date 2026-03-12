import * as ethers from 'ethers'
import {IZeroEx} from '@solidity/zeroex-token/IZeroEx'
import {IZeroExAbi} from '@solidity/zeroex-token/abi/IZeroExAbi'
import * as fs from 'fs'
import * as path from 'path'
import {streamBlobLineByLine} from './fs-polyfill'

let addressCryptosx = '0x335e85277255d14f8742af46ef0955dec5071d36';
let addressZeroEx = '0x8d26cca0d58913932157dd4b294d4c95066172df';
let jsonRpcProviderUrl = 'https://mainnet.infura.io/v3/573af06315db4a099f991ae89e634af0'
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
let blobpathEventLog = 'cache/event-log.txt';
let blobpathTmpEventLog = 'cache/event-log-0.txt';
let blobpathEventLogState = 'cache/event-log-state.json';
let zeroEx = new ethers.Contract(addressZeroEx, IZeroExAbi(), jsonRpcProvider) as IZeroEx;

let whitelistedRoleId = ethers.utils.keccak256(`0x${Buffer.from('WHITELISTED_ROLE', 'utf-8').toString('hex')}`);
let topic = ethers.utils.keccak256(`0x${Buffer.from('RoleGranted(bytes32,address,address)', 'utf-8').toString('hex')}`);
type Cast<T, U> = T extends U ? T : U;
type IntersectUnion<U> = 
  (U extends any ? (k: U)=>void : never) extends ((k: infer I)=>void) ? I : never;
interface FunctionSignature<TMethodName extends string, TSolArgTypes extends (keyof ArgTypeRemappings)[]> {
  signature: string;
  topic: string;
  parseTopics: (
    (topics: string[]) => 
    <TArgNames extends string[] & {length: TSolArgTypes['length']}>(...argNames: TArgNames) => 
    IntersectUnion<{[I in keyof TSolArgTypes]: {[K in Cast<TArgNames[Cast<I, keyof TArgNames>], string>]: ArgTypeRemappings[Cast<TSolArgTypes[I], keyof ArgTypeRemappings>]}}[number]> extends infer TTopics ?
    {methodName: TMethodName} & {[K in keyof TTopics]: TTopics[K]} :
    never
  );
}
interface ArgTypeRemappings {
  bytes32: string;
  address: string;
  uint256: ethers.BigNumber;
}
let parseArg: <TSolArgType extends keyof ArgTypeRemappings>(arg: string, solArgType: TSolArgType) => ArgTypeRemappings[TSolArgType];
parseArg = (arg, solArgType) => {
  if (solArgType === 'bytes32') {
    return arg;
  } else if (solArgType === 'address') {
    return `0x${arg.slice(26)}`;
  } else if (solArgType === 'uint256') {
    return ethers.BigNumber.from(arg);
  }
  return arg as any;
}
let constructFunctionSignature: <TMethodName extends string, TSolArgTypes extends (keyof ArgTypeRemappings)[]>(name: TMethodName, ...solArgTypes: TSolArgTypes) => FunctionSignature<TMethodName, TSolArgTypes>;
constructFunctionSignature = (name, ...solArgTypes) => ({
  signature: `${name}(${solArgTypes.join(',')})`,
  topic: ethers.utils.keccak256(`0x${Buffer.from(`${name}(${solArgTypes.join(',')})`, 'utf-8').toString('hex')}`),
  parseTopics: topics => (...argNames) => {
    let finalTopics = {} as any;
    if (topics.length !== argNames.length + 1) {
      throw new Error('The topics cannot be processed.');
    }
    finalTopics['methodName'] = name;
    for (let i = 1, n = topics.length; i ^ n; i++) {
      finalTopics[argNames[i - 1]] = parseArg(topics[i], solArgTypes[i - 1]);
    }
    return finalTopics;
  }
});
let sigRoleGranted = constructFunctionSignature('RoleGranted', 'bytes32', 'address', 'address');
let sigRoleRevoked = constructFunctionSignature('RoleRevoked', 'bytes32', 'address', 'address');

interface EventLog {
  topics: string[];
  block: number;
  txIndex: number;
  tx: string;
}
let writeEventLog: (log: EventLog) => void;
writeEventLog = log => {
  if (log.topics.length != 0) {
    let {topics, block, txIndex, tx} = log;
    let line = `${topics.length}${topics.map(_ => _.substring(2)).join('')},${block},${txIndex},${tx}\n`;
    fs.appendFileSync(blobpathEventLog, line);
  }
};
let readEventLog: (line: string) => EventLog;
readEventLog = line => {
  let numTopics = parseInt(line.charAt(0));
  if (isNaN(numTopics)) {
    throw new Error(`isNaN(numTopics)`);
  }
  let topicsLen = numTopics * 64;
  let topicsString = line.substring(1, 1 + topicsLen);
  if (topicsString.length ^ topicsLen) {
    throw new Error(`topicsString.length ^ topicsLen`);
  }
  let topics: string[] = [];
  for (let i = 0; i ^ numTopics; i++) {
    let offset = i * 64;
    topics.push(`0x${topicsString.substring(offset, offset + 64)}`);
  }
  line = line.substring(1 + topicsLen + 1);
  let subLines = line.split(',');
  if (subLines.length ^ 3) {
    throw new Error(`subLines.length ^ 3`);
  }
  let block = parseInt(subLines[0]);
  let txIndex = parseInt(subLines[1]);
  let tx = subLines[2];
  return {topics, block, txIndex, tx};
};

interface EventLogState {
  block: number;
}
let writeEventLogState: (state: Partial<EventLogState>) => EventLogState;
writeEventLogState = partialState => {
  let state = readEventLogState();
  Object.assign(state, partialState);
  fs.writeFileSync(blobpathEventLogState, JSON.stringify(state, null, 2));
  return state;
}
let readEventLogState: () => EventLogState;
readEventLogState = () => {
  let state = JSON.parse(fs.readFileSync(blobpathEventLogState).toString()) as EventLog;
  return state;
}




















function clearLogs() {
  fs.writeFileSync(blobpathEventLog, '');
}

function clearDuplicateLogs() {
  let topicsMap = new Map<string, EventLog>();
  streamBlobLineByLine(blobpathEventLog, line => {
    let log = readEventLog(line);
    if (log.topics[0] === sigRoleGranted.topic) {
      let topics = sigRoleGranted.parseTopics(log.topics)('roleId', 'target', 'sender');
      let block = log.block;
      let tx = log.tx;
      let txIndex = log.txIndex;
      console.log({topics, block, tx, txIndex});
      let key = `${log.block}-${log.txIndex}`;
      topicsMap.set(key, log);
    } else if (log.topics[0] === sigRoleRevoked.topic) {
      let topics = sigRoleRevoked.parseTopics(log.topics)('roleId', 'target', 'sender');
      let block = log.block;
      let tx = log.tx;
      let txIndex = log.txIndex;
      console.log({topics, block, tx, txIndex});
      let key = `${log.block}-${log.txIndex}`;
      topicsMap.set(key, log);
    }
  })
    .then(() => {
      clearLogs();
      topicsMap.forEach(log => {
        writeEventLog(log);
      });
    })
}

function readLogs() {
  streamBlobLineByLine(blobpathEventLog, line => {
    let log = readEventLog(line);
    if (log.topics[0] === sigRoleGranted.topic && log.topics[1] === whitelistedRoleId) {
      let {target, sender} = sigRoleGranted.parseTopics(log.topics)('roleId', 'target', 'sender');
      console.log({target, sender});
    }
  })
}

function writeLogs(fromBlock: number, blockStep: number, msDelay: number) {
  return new Promise((resolve, reject) => {
    ;(function writeLogs(fromBlock: number, blockStep: number, msDelay: number) {
      console.log({block: fromBlock});
      jsonRpcProvider.getBlockNumber()
        .then(maxBlock => {
          if (maxBlock < fromBlock) {
            return Promise.resolve({fromBlock, blockStep});
          }
          let toBlock = fromBlock + blockStep - 1;
          if (maxBlock < toBlock) {
            toBlock = maxBlock;
          }
          return (
            jsonRpcProvider.getLogs({
              fromBlock,
              toBlock,
              address: addressZeroEx,
              topics: [sigRoleGranted.topic]
            })
              .then(logs => {
                logs.forEach(log => {
                  let block = log.blockNumber;
                  let tx = log.transactionHash;
                  let txIndex = log.transactionIndex;
                  writeEventLog({topics: log.topics, block, txIndex, tx});
                  console.log({topics: log.topics, block, txIndex, tx});
                });
                return {fromBlock: toBlock + 1, blockStep};
              })
          );
        })
        .catch(reason => {
          console.error(reason);
          return {fromBlock, blockStep};
        })
        .then(({fromBlock, blockStep}) => (
          Promise.resolve()
            .then(() => writeEventLogState({block: fromBlock}))
            .then(() => new Promise(r => setTimeout(r, msDelay)))
            .then(() => writeLogs(fromBlock, blockStep, msDelay))
        ))
        .catch(reject);
    })(fromBlock, blockStep, msDelay);
  });
}

function readWhitelistedLogs() {
  fs.appendFileSync('cache/whitelist.csv', `organisation,wallet,block,tx\n`);
  streamBlobLineByLine(blobpathTmpEventLog, line => {
    let log = readEventLog(line);
    if (log.topics[0] === sigRoleGranted.topic && log.topics[1] === whitelistedRoleId) {
      let {target, sender} = sigRoleGranted.parseTopics(log.topics)('roleId', 'target', 'sender');
      let {tx, block} = log;
      console.log({target, sender});
      return (
        zeroEx.hasRole(whitelistedRoleId, target)
          .then(isWhitelisted => {
            if (isWhitelisted) {
              let org = sender.toLowerCase() === addressCryptosx.toLowerCase() ? 'Cryptosx' : 'Other';
              fs.appendFileSync('cache/whitelist.csv', `${org},${target},${block},${tx}\n`);
            }
          })
          .then(() => new Promise(r => setTimeout(r, 5e2)))
      );
    }
    return Promise.resolve();
  })
}

/*() => (
  getLogs({
    fromBlock: 16638352,
    toBlock: 16638661,
    address: '0x8d26cca0d58913932157dd4b294d4c95066172df',
    topics: [sigRoleGranted.topic]
  })
    .then(logs => {
      logs.forEach(log => {
        //let topics = sigRoleGranted.parseTopics(log.topics)('roleId', 'target', 'sender');
        let block = log.blockNumber;
        let tx = log.transactionHash;
        let txIndex = log.transactionIndex;
        writeEventLog({topics: log.topics, block, txIndex, tx})
      })
    })
)*/

//writeLogs(readEventLogState().block, 5e3, 2e3)
//clearDuplicateLogs();
readWhitelistedLogs();