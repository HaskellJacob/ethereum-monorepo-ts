import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let MigrationBin: () => string;
MigrationBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'Migration.bin')).toString()
);

export {MigrationBin}