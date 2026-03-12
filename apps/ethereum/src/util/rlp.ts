import * as rlp from 'rlp'
import * as elliptic from 'elliptic'
import BN from 'bn.js'
import {encodeHex, decodeHex, numberToHex} from '../util/encode'
import {keccak256, bytes} from '../util/AbiEncoder'

let ec = new elliptic.ec('secp256k1');

type Nested<T> = T | Array<Nested<T>>;

let mapDecoded: <T>(f: (data: Uint8Array) => T) => (decoded: Uint8Array | rlp.NestedUint8Array) => Nested<T>;
mapDecoded = <T>(f: (data: Uint8Array) => T) => (decoded: Uint8Array | rlp.NestedUint8Array) => {
  if (decoded instanceof Uint8Array) {
    return f(decoded);
  }
  let result: Array<Nested<T>> = decoded.map(mapDecoded(f));
  return result;
};

let encodeEthereum: (message: Uint8Array) => Uint8Array;
encodeEthereum = message => (
  new Uint8Array()
    .concat(bytes('\x19Ethereum Signed Message:\n'))
    .concat(bytes(`${message.length}`))
    .concat(message)
);
let encodePersonalSign = encodeEthereum;
let encodeGethSign = (message: Uint8Array) => encodeEthereum(keccak256(message));
let ecSign: (sig: elliptic.ec.Signature) => {v: number; r: Uint8Array; s: Uint8Array; rsv: Uint8Array};
ecSign = sig => {
  let r = decodeHex(sig.r.toString('hex')).lpad(32);
  let s = decodeHex(sig.s.toString('hex')).lpad(32);
  let v = sig.recoveryParam ? 28 : 27;
  let rsv = new Uint8Array().concat(r).concat(s).concat(decodeHex(numberToHex(v)));
  return {r, s, v, rsv};
};
let computeAddress: (pubKey: elliptic.curve.base.BasePoint) => [address: Uint8Array][0];
computeAddress = pubKey => {
  let x = decodeHex(pubKey.getX().toString('hex'));
  let y = decodeHex(pubKey.getY().toString('hex'));
  let address = keccak256(new Uint8Array().concat(x).concat(y)).subarray(12);
  return address;
};
/** j = 0 | 1 | 2 | 3 */
let recoverPubKey: (msg: Uint8Array, signature: elliptic.ec.Signature, j?: number) => [pubKey: elliptic.curve.base.BasePoint][0];
recoverPubKey = (msg, signature, j = signature.recoveryParam || 0) => {
  let pubKey = ec.recoverPubKey(msg, signature, j);
  return pubKey;
};
let recoverAddress: (msg: Uint8Array, signature: elliptic.ec.Signature) => [address: Uint8Array][0];
recoverAddress = (msg, signature) => (
  computeAddress(recoverPubKey(msg, signature, signature.recoveryParam || 0))
);
let splitRSV: (rsv: Uint8Array) => elliptic.ec.Signature;
splitRSV = rsv => ({
  r: new BN(rsv.subarray(0, 32)),
  s: new BN(rsv.subarray(32, 64)),
  recoveryParam: encodeHex(rsv.subarray(64, 65)) === '1b' ? 0 : 1,
  toDER: () => {throw new Error()},
});

export {
  ec,
  mapDecoded,
  encodeEthereum,
  encodeGethSign,
  encodePersonalSign,
  ecSign,
  computeAddress,
  recoverPubKey,
  recoverAddress,
  splitRSV,
}