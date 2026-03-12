import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let PolyDistributionAbi: () => ethers.ContractInterface;
PolyDistributionAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'PolyDistribution.abi')).toString())
);

export {PolyDistributionAbi}