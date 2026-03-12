import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let SecurityTokenProxyBin: (remappings: Record<string, string>) => string;
SecurityTokenProxyBin = (remappings) => {
  let bytecode = fs.readFileSync(path.join(folderpathBin, 'SecurityTokenProxy.bin')).toString();
  bytecode = bytecode.split('\n')[0];
  for (let k in remappings) {
    let v = remappings[k];
    bytecode = bytecode.split(k).join(v);
  }
  return bytecode;
};

export {SecurityTokenProxyBin}