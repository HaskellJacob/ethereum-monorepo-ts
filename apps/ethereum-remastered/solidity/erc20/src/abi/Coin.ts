import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let CoinAbi: () => ethers.ContractInterface;
CoinAbi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'Coin.abi')).toString())
);

export {CoinAbi}