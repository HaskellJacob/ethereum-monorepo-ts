import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ProxyAbi: () => ethers.ContractInterface;
ProxyAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'Proxy.abi')).toString())
);

export {ProxyAbi}