import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let DataStoreFactoryAbi: () => ethers.ContractInterface;
DataStoreFactoryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'DataStoreFactory.abi')).toString())
);

export {DataStoreFactoryAbi}