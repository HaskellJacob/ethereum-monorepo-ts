import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ERC20AccessControlFeatureBin: () => string;
ERC20AccessControlFeatureBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'ERC20AccessControlFeature.bin')).toString()
);

export {ERC20AccessControlFeatureBin}