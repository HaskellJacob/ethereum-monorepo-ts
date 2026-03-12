import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ERC1820RegistryBin: () => string;
ERC1820RegistryBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'ERC1820Registry.bin')).toString()
);

export {ERC1820RegistryBin}