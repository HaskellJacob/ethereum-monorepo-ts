import * as ethers from 'ethers'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {Abi} from '@jacob-haskell-curry/ethereum/Abi'
import {T} from '@jacob-haskell-curry/core'

let getMnemonicPhrase = () => {
  let wallet = ethers.Wallet.createRandom();
  let mnemonicPhrase = wallet.mnemonic.phrase;
  return mnemonicPhrase;
};
getMnemonicPhrase = () => {
  let entropy = Abi.randomBytes(32);
  return ethers.utils.entropyToMnemonic(entropy);
};

let mnemonicPhrase = getMnemonicPhrase();
mnemonicPhrase = 'issue gain gate number attitude affair suspect render play play garlic already immune hip cabin swarm forum dust honey exclude flee soda powder twice';
let seed = ethers.utils.mnemonicToSeed(mnemonicPhrase);
console.log({
  mnemonicPhrase,
  seed,
});
let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);

let getAccount: (seedNode: ethers.utils.HDNode, index: T.Int) => [accountNode: ethers.utils.HDNode][0];
getAccount = (seedNode, index) => (
  seedNode.derivePath(`m/44'/60'/0'/0/${index}`)
);

let accountNode = getAccount(seedNode, 3);
console.log({
  address: accountNode.address,
  privateKey: accountNode.privateKey,
})