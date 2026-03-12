import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let cctTokenBin: () => string;
cctTokenBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'cctToken.bin')).toString()
);

export {cctTokenBin}