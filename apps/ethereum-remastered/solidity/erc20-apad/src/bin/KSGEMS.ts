import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let KSGEMSBin: () => string;
KSGEMSBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'KSGEMS.bin')).toString()
);

export {KSGEMSBin}