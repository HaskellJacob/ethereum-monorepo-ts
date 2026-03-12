import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let DIGauImplementationV2Bin: () => string;
DIGauImplementationV2Bin = () => (
  fs.readFileSync(path.join(folderpathBin, 'DIGauImplementationV2.bin')).toString()
);

export {DIGauImplementationV2Bin}