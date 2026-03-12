import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let SimpleFunctionRegistryFeatureBin: () => string;
SimpleFunctionRegistryFeatureBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'SimpleFunctionRegistryFeature.bin')).toString()
);

export {SimpleFunctionRegistryFeatureBin}