import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ERC1820RegistryAbi: () => ethers.ContractInterface;
ERC1820RegistryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'ERC1820Registry.abi')).toString())
);

export {ERC1820RegistryAbi}