import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let SecurityTokenRegistryAbi: () => ethers.ContractInterface;
SecurityTokenRegistryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'SecurityTokenRegistry.abi')).toString())
);

export {SecurityTokenRegistryAbi}