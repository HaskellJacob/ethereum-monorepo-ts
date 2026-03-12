import * as elliptic from 'elliptic'
import {encodeHex, decodeHex, numberToHex, Hex} from './hex'
import {keccak256, bytes} from './abi'
import bigInt from 'big-integer'
import BN from 'bn.js'

let ec = new elliptic.ec('secp256k1');

let computeAddress: (pubKey: elliptic.curve.base.BasePoint) => [address: Uint8Array][0];
computeAddress = pubKey => {
  let x = decodeHex(pubKey.getX().toString('hex'));
  let y = decodeHex(pubKey.getY().toString('hex'));
  let address = keccak256(new Uint8Array().concat(x).concat(y)).subarray(12);
  return address;
};

let recoverPubKey: (msg: Uint8Array, signature: elliptic.ec.Signature) => [pubKey: elliptic.curve.base.BasePoint][0];
recoverPubKey = (msg, signature) => {
  let pubKey = ec.recoverPubKey(msg, signature, signature.recoveryParam || 0);
  return pubKey;
};

let recoverAddress: (msg: Uint8Array, signature: elliptic.ec.Signature) => [address: Uint8Array][0];
recoverAddress = (msg, signature) => (
  computeAddress(recoverPubKey(msg, signature))
);

let splitSignature: (rsv: Uint8Array) => elliptic.ec.Signature;
splitSignature = rsv => ({
  r: new BN(rsv.subarray(0, 32)),
  s: new BN(rsv.subarray(32, 64)),
  recoveryParam: rsv.subarray(64, 65).eq(new Uint8Array([0x1b])) ? 0 : 1,
  toDER: () => {throw new Error()},
});

let joinSignature: (sig: elliptic.ec.Signature) => {v: Uint8Array; r: Uint8Array; s: Uint8Array; rsv: Uint8Array};
joinSignature = sig => {
  let r = decodeHex(sig.r.toString('hex')).lpad(32);
  let s = decodeHex(sig.s.toString('hex')).lpad(32);
  let v = new Uint8Array([sig.recoveryParam ? 0x1c : 0x1b]);
  let rsv = new Uint8Array().concat(r).concat(s).concat(v);
  return {r, s, v, rsv};
};

export {
  ec,
  joinSignature,
  computeAddress,
  recoverPubKey,
  recoverAddress,
  splitSignature,
}