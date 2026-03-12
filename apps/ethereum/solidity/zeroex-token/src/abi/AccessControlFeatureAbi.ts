import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let AccessControlFeatureAbi: () => ethers.ContractInterface;
AccessControlFeatureAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'AccessControlFeature.abi')).toString())
);

export {AccessControlFeatureAbi}