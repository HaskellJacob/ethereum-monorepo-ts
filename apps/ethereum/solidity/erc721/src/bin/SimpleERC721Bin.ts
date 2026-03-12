import * as fs from 'fs'
import * as path from 'path'
import {folderpathBin} from './common'

let SimpleERC721Bin: () => string;
SimpleERC721Bin = () => (
  fs.readFileSync(path.join(folderpathBin, 'SimpleERC721.bin')).toString()
);

export {SimpleERC721Bin}