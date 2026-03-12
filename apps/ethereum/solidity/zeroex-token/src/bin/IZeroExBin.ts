import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let IZeroExBin: () => string;
IZeroExBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'IZeroEx.bin')).toString()
);

export {IZeroExBin}