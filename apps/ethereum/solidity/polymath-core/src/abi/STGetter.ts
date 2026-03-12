import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let STGetterAbi: () => ethers.ContractInterface;
STGetterAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'STGetter.abi')).toString())
);

export {STGetterAbi}