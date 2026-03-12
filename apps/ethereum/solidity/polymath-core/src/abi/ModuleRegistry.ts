import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ModuleRegistryAbi: () => ethers.ContractInterface;
ModuleRegistryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'ModuleRegistry.abi')).toString())
);

export {ModuleRegistryAbi}