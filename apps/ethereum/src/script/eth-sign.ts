import * as elliptic from 'elliptic'
import {Buffer} from 'buffer'
import * as config from '@local/config/common'
import {encodeHex, decodeHex, numberToHex} from '../util/encode'
import {bytes, keccak256} from '../util/AbiEncoder'
import * as ethers from 'ethers' // cheat

let encodeEthereum: (message: Uint8Array) => Uint8Array;
encodeEthereum = message => (
  new Uint8Array()
    .concat(bytes('\x19Ethereum Signed Message:\n'))
    .concat(bytes(`${message.length}`))
    .concat(message)
);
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
let recoverPubKey: (msg: Uint8Array, signature: elliptic.ec.Signature, j?: number) => [pubKey: elliptic.curve.base.BasePoint][0];
recoverPubKey = (msg, signature, j = signature.recoveryParam || 0) => {
  let pubKey = ec.recoverPubKey(msg, signature, j);
  return pubKey;
};
let recoverAddress: (msg: Uint8Array, signature: elliptic.ec.Signature) => [address: Uint8Array][0];
recoverAddress = (msg, signature) => (
  computeAddress(recoverPubKey(msg, signature))
);

let privKey = decodeHex(config.privateKeyDeployer);
let ec = new elliptic.ec('secp256k1');
let key = ec.keyFromPrivate(privKey);
let pubKey = key.getPublic();
let address0 = computeAddress(pubKey);

let signingKey = new ethers.utils.SigningKey(privKey);
let utf8Message = 'shitty';
let message = bytes(utf8Message);
let encoded = keccak256(encodeEthereum(message));
let sig = signingKey.signDigest(encoded);
// flatSig = abi.encodePacked(r, s, hex(v))
let flatSig = ethers.utils.joinSignature(sig);
let address2 = decodeHex(ethers.utils.recoverAddress(encoded, sig));

let ecSig = key.sign(encoded, {canonical: true});
let {v, r, s, rsv} = ecSign(ecSig);
let address1 = recoverAddress(encoded, ecSig);
console.log({
  v,
  r: encodeHex(r),
  s: encodeHex(s),
  rsv: encodeHex(rsv),
});

console.log({
  encoded: encodeHex(encoded),
  privKey: encodeHex(privKey),
  address0: encodeHex(address0),
  address1: encodeHex(address1),
  address2: encodeHex(address2),
  sig,
  flatSig,
});