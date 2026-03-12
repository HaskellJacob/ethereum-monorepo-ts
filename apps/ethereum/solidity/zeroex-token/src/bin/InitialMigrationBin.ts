import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let InitialMigrationBin: () => string;
InitialMigrationBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'InitialMigration.bin')).toString()
);

export {InitialMigrationBin}