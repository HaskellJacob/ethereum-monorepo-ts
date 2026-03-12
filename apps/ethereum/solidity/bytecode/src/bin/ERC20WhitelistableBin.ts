import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ERC20WhitelistableBin: () => string;
ERC20WhitelistableBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'ERC20Whitelistable.bin')).toString()
);

export {ERC20WhitelistableBin}