import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let ProxyBin: () => string;
ProxyBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'Proxy.bin')).toString()
);

export {ProxyBin}