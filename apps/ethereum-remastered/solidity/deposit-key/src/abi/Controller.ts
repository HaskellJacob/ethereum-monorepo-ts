import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let ControllerAbi: () => ethers.ContractInterface;
ControllerAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'Controller.abi')).toString())
);

export {ControllerAbi}