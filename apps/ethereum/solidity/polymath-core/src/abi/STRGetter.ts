import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let STRGetterAbi: () => ethers.ContractInterface;
STRGetterAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'STRGetter.abi')).toString())
);

export {STRGetterAbi}