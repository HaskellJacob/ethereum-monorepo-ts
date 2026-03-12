import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let TokenLibAbi: () => ethers.ContractInterface;
TokenLibAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'TokenLib.abi')).toString())
);

export {TokenLibAbi}