import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ERC20WhitelistableAbi: () => ethers.ContractInterface;
ERC20WhitelistableAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'ERC20Whitelistable.abi')).toString())
);

export {ERC20WhitelistableAbi}