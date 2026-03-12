import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let AdminUpgradeabilityProxyAbi: () => ethers.ContractInterface;
AdminUpgradeabilityProxyAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'AdminUpgradeabilityProxy.abi')).toString())
);

export {AdminUpgradeabilityProxyAbi}