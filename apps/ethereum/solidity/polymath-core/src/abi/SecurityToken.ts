import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let SecurityTokenAbi: () => ethers.ContractInterface;
SecurityTokenAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'SecurityToken.abi')).toString())
);

export {SecurityTokenAbi}