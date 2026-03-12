import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let STRGetterBin: (remappings: Record<string, string>) => string;
STRGetterBin = (remappings) => {
  let bytecode = fs.readFileSync(path.join(folderpathBin, 'STRGetter.bin')).toString();
  bytecode = bytecode.split('\n')[0];
  for (let k in remappings) {
    let v = remappings[k];
    bytecode = bytecode.split(k).join(v);
  }
  return bytecode;
};

export {STRGetterBin}