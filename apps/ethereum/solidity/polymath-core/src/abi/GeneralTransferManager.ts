import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let GeneralTransferManagerAbi: () => ethers.ContractInterface;
GeneralTransferManagerAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'GeneralTransferManager.abi')).toString())
);

export {GeneralTransferManagerAbi}