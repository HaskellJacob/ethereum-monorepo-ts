import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let PolyOracleBin: (remappings: Record<string, string>) => string;
PolyOracleBin = (remappings) => {
  let bytecode = fs.readFileSync(path.join(folderpathBin, 'PolyOracle.bin')).toString();
  bytecode = bytecode.split('\r\n')[0];
  for (let k in remappings) {
    let v = remappings[k];
    bytecode = bytecode.split(k).join(v);
  }
  return bytecode;
};

export {PolyOracleBin}