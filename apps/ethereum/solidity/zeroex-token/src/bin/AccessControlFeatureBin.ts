import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let AccessControlFeatureBin: () => string;
AccessControlFeatureBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'AccessControlFeature.bin')).toString()
);

export {AccessControlFeatureBin}