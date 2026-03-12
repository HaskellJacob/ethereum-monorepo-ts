import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let GeneralTransferManagerFactoryAbi: () => ethers.ContractInterface;
GeneralTransferManagerFactoryAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'GeneralTransferManagerFactory.abi')).toString())
);

export {GeneralTransferManagerFactoryAbi}