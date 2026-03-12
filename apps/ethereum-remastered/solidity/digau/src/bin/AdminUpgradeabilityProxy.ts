import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let AdminUpgradeabilityProxyBin: () => string;
AdminUpgradeabilityProxyBin = () => (
  fs.readFileSync(path.join(folderpathBin, 'AdminUpgradeabilityProxy.bin')).toString()
);

export {AdminUpgradeabilityProxyBin}