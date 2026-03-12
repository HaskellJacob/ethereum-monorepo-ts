import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let CoinBin: () => string;
CoinBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'Coin.bin')).toString()
);

export {CoinBin}