import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let PolyOracleAbi: () => ethers.ContractInterface;
PolyOracleAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'PolyOracle.abi')).toString())
);

export {PolyOracleAbi}