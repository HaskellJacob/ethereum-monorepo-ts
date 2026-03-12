import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let IERC20Abi: () => ethers.ContractInterface;
IERC20Abi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'IERC20.abi')).toString())
);

export {IERC20Abi}