import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let SecurityTokenRegistryBin: () => string;
SecurityTokenRegistryBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'SecurityTokenRegistry.bin')).toString()
);

export {SecurityTokenRegistryBin}