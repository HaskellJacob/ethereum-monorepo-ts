import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let SecurityTokenBin: (remappings: Record<string, string>) => string;
SecurityTokenBin = (remappings) => {
  let bytecode = fs.readFileSync(path.join(folderpathBin, 'SecurityToken.bin')).toString();
  bytecode = bytecode.split('\r\n')[0];
  for (let k in remappings) {
    let v = remappings[k];
    bytecode = bytecode.split(k).join(v);
  }
  return bytecode;
};

export {SecurityTokenBin}