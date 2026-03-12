import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ERC1400Abi: () => ethers.ContractInterface;
ERC1400Abi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'ERC1400.abi')).toString())
);

export {ERC1400Abi}