import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ERC20AccessControlFeatureAbi: () => ethers.ContractInterface;
ERC20AccessControlFeatureAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'ERC20AccessControlFeature.abi')).toString())
);

export {ERC20AccessControlFeatureAbi}