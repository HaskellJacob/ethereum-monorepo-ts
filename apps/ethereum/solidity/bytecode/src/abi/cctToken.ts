import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let cctTokenAbi: () => ethers.ContractInterface;
cctTokenAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'cctToken.abi')).toString())
);

export {cctTokenAbi}