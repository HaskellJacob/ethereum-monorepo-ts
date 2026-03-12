import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let STFactoryAbi: () => ethers.ContractInterface;
STFactoryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'STFactory.abi')).toString())
);

export {STFactoryAbi}