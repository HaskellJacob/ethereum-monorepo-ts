import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let IZeroExAbi: () => ethers.ContractInterface;
IZeroExAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'IZeroEx.abi')).toString())
);

export {IZeroExAbi}