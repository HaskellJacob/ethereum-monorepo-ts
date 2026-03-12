import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let STBUAbi: () => ethers.ContractInterface;
STBUAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'STBU.abi')).toString())
);

export {STBUAbi}