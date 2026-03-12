import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ModuleRegistryBin: () => string;
ModuleRegistryBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'ModuleRegistry.bin')).toString()
);

export {ModuleRegistryBin}