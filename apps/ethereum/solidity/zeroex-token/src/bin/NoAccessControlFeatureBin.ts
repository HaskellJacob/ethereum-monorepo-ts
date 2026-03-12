import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let NoAccessControlFeatureBin: () => string;
NoAccessControlFeatureBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'NoAccessControlFeature.bin')).toString()
);

export {NoAccessControlFeatureBin}