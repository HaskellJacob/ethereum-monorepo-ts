import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let GreenXPlatformTokenBin: () => string;
GreenXPlatformTokenBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'GreenXPlatformToken.bin')).toString()
);

export {GreenXPlatformTokenBin}