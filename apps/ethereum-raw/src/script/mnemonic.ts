import * as ethers from 'ethers'
import {randomBytes} from 'crypto'
import {HDNode} from '@ethersproject/hdnode'
import * as hdnode from '@ethersproject/hdnode'
import * as hex from '../util/hex'
import * as fs from 'fs'
import {keccak256, bytes} from '../util/abi'

let fromMnemonic: (mnemonicPhrase: string, mnemonicPassphrase?: string, path?: string, wordlist?: string | ethers.ethers.Wordlist) => any;
fromMnemonic = (mnemonicPhrase, mnemonicPassphrase, path = hdnode.defaultPath, wordlist) => {
  return new ethers.Wallet(HDNode.fromMnemonic(mnemonicPhrase, mnemonicPassphrase, wordlist).derivePath(path).privateKey);
}

let mnemonicPassphrase = '';
let entropy = hex.decode(hex.encode(randomBytes(32)));
entropy = hex.decode('0x302cb8a135c4858b96a2a1759a43e960e6d4c77c12b159768f48cf0dda7f6563');
let mnemonic = ethers.utils.entropyToMnemonic(entropy);
mnemonic = 'federal train gather tumble service amount address need tail crunch better baby'
let mnemonicWords = mnemonic.split(' ').length;
let recoveredEntropy = hex.decode(ethers.utils.mnemonicToEntropy(mnemonic));
let wallet = fromMnemonic(mnemonic, mnemonicPassphrase);

console.log({
  privateKey: wallet.privateKey,
  address: wallet.address,
})

let wordlistChecksum = keccak256(bytes(fs.readFileSync('wordlist-english.txt', 'utf8')));

console.log({
  entropy: hex.encode(entropy),
  mnemonic,
  mnemonicWords,
  recoveredEntropy: hex.encode(recoveredEntropy),
  wordlistChecksum: hex.encode(wordlistChecksum),
})