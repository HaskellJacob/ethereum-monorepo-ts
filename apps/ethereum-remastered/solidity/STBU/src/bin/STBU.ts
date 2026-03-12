import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let STBUBin: () => string;
STBUBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'STBU.bin')).toString()
);

export {STBUBin}