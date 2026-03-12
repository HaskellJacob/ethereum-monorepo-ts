import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let KVPMegaERC20Bin: () => string;
KVPMegaERC20Bin = () => (
  fs.readFileSync(path.join(folderpathBin, 'KVPMegaERC20.bin')).toString()
);

export {KVPMegaERC20Bin}