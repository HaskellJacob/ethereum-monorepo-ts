import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let SimpleFunctionRegistryFeatureAbi: () => ethers.ContractInterface;
SimpleFunctionRegistryFeatureAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'SimpleFunctionRegistryFeature.abi')).toString())
);

export {SimpleFunctionRegistryFeatureAbi}