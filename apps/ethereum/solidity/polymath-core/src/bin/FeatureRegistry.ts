import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let FeatureRegistryBin: () => string;
FeatureRegistryBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'FeatureRegistry.bin')).toString()
);

export {FeatureRegistryBin}