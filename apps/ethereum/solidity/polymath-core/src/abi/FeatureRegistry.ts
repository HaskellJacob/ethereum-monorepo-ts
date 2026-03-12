import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let FeatureRegistryAbi: () => ethers.ContractInterface;
FeatureRegistryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'FeatureRegistry.abi')).toString())
);

export {FeatureRegistryAbi}