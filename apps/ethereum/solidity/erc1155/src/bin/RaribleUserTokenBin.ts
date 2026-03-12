import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let RaribleUserTokenBin: () => string;
RaribleUserTokenBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'RaribleUserToken.bin')).toString()
);

export {RaribleUserTokenBin}