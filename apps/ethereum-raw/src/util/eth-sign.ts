import '../polyfill/Uint8Array'
import {bytes, keccak256} from './abi'

let encodeEthereum: (message: Uint8Array) => Uint8Array;
encodeEthereum = message => (
  new Uint8Array()
    .concat(bytes('\x19Ethereum Signed Message:\n'))
    .concat(bytes(`${message.length}`))
    .concat(message)
);
let encodePersonalSign = encodeEthereum;
let encodeGethSign = (message: Uint8Array) => encodeEthereum(keccak256(message));

export {
  encodeEthereum,
  encodePersonalSign,
  encodeGethSign,
}