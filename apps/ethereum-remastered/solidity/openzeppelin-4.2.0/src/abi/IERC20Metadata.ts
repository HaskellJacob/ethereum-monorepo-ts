import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let IERC20MetadataAbi: () => ethers.ContractInterface;
IERC20MetadataAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'IERC20Metadata.abi')).toString())
);

export {IERC20MetadataAbi}