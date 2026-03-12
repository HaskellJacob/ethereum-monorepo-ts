import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let PolymathRegistryBin: () => string;
PolymathRegistryBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'PolymathRegistry.bin')).toString()
);

export {PolymathRegistryBin}