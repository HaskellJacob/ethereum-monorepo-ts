import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ZeroExAbi: () => ethers.ContractInterface;
ZeroExAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'ZeroEx_.abi')).toString())
);

export {ZeroExAbi}