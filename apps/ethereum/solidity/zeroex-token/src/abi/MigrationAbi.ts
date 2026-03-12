import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let MigrationAbi: () => ethers.ContractInterface;
MigrationAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'Migration.abi')).toString())
);

export {MigrationAbi}