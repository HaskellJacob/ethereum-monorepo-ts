import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ERC1400Bin: () => string;
ERC1400Bin = () => (
  fs.readFileSync(path.join(folderpathBin, 'ERC1400.bin')).toString()
);

export {ERC1400Bin}