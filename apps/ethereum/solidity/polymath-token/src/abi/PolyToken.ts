import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let PolyTokenAbi: () => ethers.ContractInterface;
PolyTokenAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'PolyToken.abi')).toString())
);

export {PolyTokenAbi}