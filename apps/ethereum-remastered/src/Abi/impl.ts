import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import {T, $} from '@jacob-haskell-curry/core'
import {keccak256 as sha3_256} from 'emn178/sha3'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex/impl'
import {randomBytes} from 'crypto'

let bytes = (utf8: T.String): Uint8Array => (
  Buffer.from(utf8, 'utf8')
);

let bytes4: (data: Uint8Array) => Uint8Array;
bytes4 = data => data.subarray(0, 4);

let keccak256: (data: Uint8Array) => Uint8Array;
keccak256 = data => (
  Hex.decode(new Hex(sha3_256(data)))
);

let encodeFunctionSelector: (functionAbi: T.String) => Uint8Array;
encodeFunctionSelector = abi => (
  bytes4(keccak256(bytes(abi)))
);
class Abi {
  static bytes = bytes;
  static bytes4 = bytes4;
  static keccak256 = keccak256;
  static encodeFunctionSelector = encodeFunctionSelector;
  static randomBytes = (byteSize: T.Int = 32) => Hex.decode(Hex.encode(randomBytes(byteSize)));
}
export {Abi}
export default Abi