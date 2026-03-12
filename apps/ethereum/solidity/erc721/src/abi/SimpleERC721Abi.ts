import * as fs from 'fs'
import * as path from 'path'
import * as ethers from 'ethers'
import {folderpathAbi} from './common'

let SimpleERC721Abi: () => ethers.ContractInterface;
SimpleERC721Abi = () => (
  JSON.parse(fs.readFileSync(path.join(folderpathAbi, 'SimpleERC721.abi')).toString())
);

export {SimpleERC721Abi}