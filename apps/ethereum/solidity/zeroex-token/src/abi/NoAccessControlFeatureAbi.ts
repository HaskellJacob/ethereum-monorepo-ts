import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let NoAccessControlFeatureAbi: () => ethers.ContractInterface;
NoAccessControlFeatureAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'NoAccessControlFeature.abi')).toString())
);

export {NoAccessControlFeatureAbi}