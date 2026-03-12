import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let PolymathRegistryAbi: () => ethers.ContractInterface;
PolymathRegistryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'PolymathRegistry.abi')).toString())
);

export {PolymathRegistryAbi}