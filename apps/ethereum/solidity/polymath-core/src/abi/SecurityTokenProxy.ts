import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let SecurityTokenProxyAbi: () => ethers.ContractInterface;
SecurityTokenProxyAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'SecurityTokenProxy.abi')).toString())
);

export {SecurityTokenProxyAbi}