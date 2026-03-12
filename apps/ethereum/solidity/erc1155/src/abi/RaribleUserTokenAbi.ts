import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let RaribleUserTokenAbi: () => ethers.ContractInterface;
RaribleUserTokenAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'RaribleUserToken.abi')).toString())
);

export {RaribleUserTokenAbi}