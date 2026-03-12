import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ZeroExBin: () => string;
ZeroExBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'ZeroEx_.bin')).toString()
);

export {ZeroExBin}