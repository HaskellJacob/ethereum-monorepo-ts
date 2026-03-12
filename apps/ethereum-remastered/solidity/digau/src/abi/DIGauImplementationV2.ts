import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let DIGauImplementationV2Abi: () => ethers.ContractInterface;
DIGauImplementationV2Abi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'DIGauImplementationV2.abi')).toString())
);

export {DIGauImplementationV2Abi}