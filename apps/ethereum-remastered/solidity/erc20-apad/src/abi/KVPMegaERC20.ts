import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let KVPMegaERC20Abi: () => ethers.ContractInterface;
KVPMegaERC20Abi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'KVPMegaERC20.abi')).toString())
);

export {KVPMegaERC20Abi}