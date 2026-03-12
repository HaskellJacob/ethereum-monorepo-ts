import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ControllerBin: () => string;
ControllerBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'Controller.bin')).toString()
);

export {ControllerBin}