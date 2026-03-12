import * as nacl from 'tweetnacl'
import extend from 'tweetnacl-sealedbox'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {computeSeed} from '@jacob-haskell-curry/ethereum/util/nacl'
import {config} from '@local/config/app/main'
import {T, $} from '@jacob-haskell-curry/core'
import * as ethers from 'ethers'
extend(nacl);

let conf = config();
let nonce = computeSeed(Hex.decode(new Hex(conf.nonce)), 5);
let secretKey = computeSeed(Hex.decode(new Hex(conf.secretKey)), 5);

let encrypt = (plaintext: Uint8Array) => {
  let ciphertext = nacl.secretbox(plaintext, nonce, secretKey);
  return ciphertext;
};

let decrypt = (ciphertext: Uint8Array) => {
  let plaintext = nacl.secretbox.open(ciphertext, nonce, secretKey);
  if (!plaintext)
    throw new Error(`The ciphertext {ciphertext}="${Hex.encode(ciphertext).toString()}" cannot be decrypted.`);
  return plaintext;
};

(() => (
  console.log(Hex.encode(encrypt(Hex.decode(new Hex('privateKey')))).toString())
  //console.log({_____:Hex.encode(encrypt(Hex.decode(new Hex(conf.privateKeyWallet)))).toString()})
));

let privateKeyOperator = (
  $.applyL(decrypt(Hex.decode(new Hex(conf.privateKeyOperator))))
  (_ => Hex.encode(_).toString())
);

let privateKeyWallet = (
  $.applyL(decrypt(Hex.decode(new Hex(conf.privateKeyWallet))))
  (_ => Hex.encode(_).toString())
);

let addressOperator = new ethers.Wallet(privateKeyOperator).address;
let addressWallet = new ethers.Wallet(privateKeyWallet).address;

export {nonce, secretKey, privateKeyOperator, privateKeyWallet, addressOperator, addressWallet}

;(() => console.log({
  nonce: Hex.encode(nonce).toString(),
  nonceLength: nonce.length,
  secretKey: Hex.encode(secretKey).toString(),
  secretKeyLength: secretKey.length,
  privateKeyOperator,
  privateKeyWallet,
  addressOperator,
  addressWallet,
}));