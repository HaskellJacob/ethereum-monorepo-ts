import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let IERC20Bin: () => string;
IERC20Bin = () => (
  fs.readFileSync(path.join(folderpathBin, 'IERC20.bin')).toString()
);

export {IERC20Bin}