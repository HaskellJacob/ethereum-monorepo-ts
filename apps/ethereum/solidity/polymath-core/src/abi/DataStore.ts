import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let DataStoreAbi: () => ethers.ContractInterface;
DataStoreAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'DataStore.abi')).toString())
);

export {DataStoreAbi}