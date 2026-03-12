import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let OwnableFeatureBin: () => string;
OwnableFeatureBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'OwnableFeature.bin')).toString()
);

export {OwnableFeatureBin}