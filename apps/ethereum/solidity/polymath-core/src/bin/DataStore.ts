import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let DataStoreBin: (remappings: Record<string, string>) => string;
DataStoreBin = (remappings) => {
  let bytecode = fs.readFileSync(path.join(folderpathBin, 'DataStore.bin')).toString();
  bytecode = bytecode.split('\n')[0];
  for (let k in remappings) {
    let v = remappings[k];
    bytecode = bytecode.split(k).join(v);
  }
  return bytecode;
};

export {DataStoreBin}