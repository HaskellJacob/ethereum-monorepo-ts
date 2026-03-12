import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let GreenXPlatformTokenAbi: () => ethers.ContractInterface;
GreenXPlatformTokenAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'GreenXPlatformToken.abi')).toString())
);

export {GreenXPlatformTokenAbi}