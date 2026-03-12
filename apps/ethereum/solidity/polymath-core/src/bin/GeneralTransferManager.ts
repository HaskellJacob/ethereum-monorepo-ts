import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let GeneralTransferManagerBin: (remappings: Record<string, string>) => string;
GeneralTransferManagerBin = (remappings) => {
  let bytecode = fs.readFileSync(path.join(folderpathBin, 'GeneralTransferManager.bin')).toString();
  bytecode = bytecode.split('\n')[0];
  for (let k in remappings) {
    let v = remappings[k];
    bytecode = bytecode.split(k).join(v);
  }
  return bytecode;
};

export {GeneralTransferManagerBin}