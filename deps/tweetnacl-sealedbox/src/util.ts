import * as nacl from 'tweetnacl'
import {blake2b} from 'blakejs'
import 'js-polyfill'

let overheadLength = nacl.box.publicKeyLength + nacl.box.overheadLength;

let genNonce: (ephemeralPublicKey: Uint8Array, recipientPublicKey: Uint8Array) => [nonce: Uint8Array][0];
genNonce = (ephemeralPublicKey, recipientPublicKey) => (
  blake2b(new Uint8Array(0).concat(ephemeralPublicKey, recipientPublicKey), undefined, nacl.box.nonceLength)
);

let seal: (message: Uint8Array, recipientPublicKey: Uint8Array) => [ciphertext: Uint8Array][0];
seal = (message, recipientPublicKey) => {
  let ciphertext = new Uint8Array(overheadLength + message.length);
  let ephemeralKey = nacl.box.keyPair();
  let offset = 0;
  ciphertext.set(ephemeralKey.publicKey, offset);
  offset += ephemeralKey.publicKey.length;
  let nonce = genNonce(ephemeralKey.publicKey, recipientPublicKey);
  let innerCiphertext = nacl.box(message, nonce, recipientPublicKey, ephemeralKey.secretKey);
  ciphertext.set(innerCiphertext, offset);
  return ciphertext;
};

let open: (ciphertext: Uint8Array, recipientSecretKey: Uint8Array, recipientPublicKey?: Uint8Array) => [message: Uint8Array | null][0];
open = (ciphertext, recipientSecretKey, recipientPublicKey = nacl.box.keyPair.fromSecretKey(recipientSecretKey).publicKey) => {
  let ephemeralPublicKey = ciphertext.subarray(0, nacl.box.publicKeyLength);
  let innerCiphertext = ciphertext.subarray(nacl.box.publicKeyLength);
  let nonce = genNonce(ephemeralPublicKey, recipientPublicKey);
  return nacl.box.open(innerCiphertext, nonce, ephemeralPublicKey, recipientSecretKey);
};

export {
  overheadLength,
  genNonce,
  seal,
  open,
}