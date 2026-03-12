import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let IERC20MetadataBin: () => string;
IERC20MetadataBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'IERC20Metadata.bin')).toString()
);

export {IERC20MetadataBin}