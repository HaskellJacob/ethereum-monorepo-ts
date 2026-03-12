import * as rlp from 'rlp'
import * as elliptic from 'elliptic'
import BN from 'bn.js'
import {encodeHex, decodeHex, numberToHex} from '../util/encode'
import {keccak256, bytes} from '../util/AbiEncoder'
import * as ethers from 'ethers'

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

;(function () {
  let m = 'verified ';
  let rsv = decodeHex('0x8c652df39f6c0dab6b5381aabb10d49a080f0d275ada424164eb47fcca5e7f86428f53320722010a735abecf320e01fc7f390a2fae583fe3b29a7bfa4f7586b21c');

  console.log(
    ethers.utils.recoverAddress(
      encodeEthereum(bytes(m)),
      //encodeEthereum(keccak256(Buffer.from(m))),
      ethers.utils.splitSignature(rsv)
    )
  )
  console.log(encodeHex(
    recoverAddress(
      encodeEthereum(bytes(m)),
      //encodeEthereum(keccak256(Buffer.from(m))),
      splitRSV(rsv)
    ))
  );
});

let privKey = decodeHex('5448676e15ecbd999a424ad4718edb111a921ae943954dd57a5348a8f0e379a5');
let key = ec.keyFromPrivate(privKey);
let pubKey = key.getPublic();
let address0 = computeAddress(pubKey);

let nonce = decodeHex('0x01');
let gasPrice = decodeHex(Number(1e9).toString(16));
let gasLimit = decodeHex(Number(1e5).toString(16));
let to = decodeHex('0x966c796179e26739026c02D1118ae689DC5791A5');
let value = decodeHex('0x');
let data = decodeHex('0x9b19251a0000000000000000000000008a25Bc4cDDC9DCe72E150DffADece41A94bb912f');
let chainId = decodeHex(numberToHex(1337));

f0();

function f0() {
  let unsignedTx = rlp.encode([
    nonce, gasPrice, gasLimit, to, value, data, chainId,
    decodeHex('0x'),
    decodeHex('0x'),
  ]);
  let hashUnsignedTx = keccak256(encodeGethSign(unsignedTx));// wrong
  hashUnsignedTx = keccak256(unsignedTx);// correct
  let ecSig = key.sign(hashUnsignedTx, {canonical: true});
  let {v: _v, r, s} = ecSign(ecSig);
  (() => {
    _v += Number(encodeHex(chainId)) * 2 + 8;
  })();
  let v = decodeHex(numberToHex(_v));
  
  let address1 = recoverAddress(hashUnsignedTx, ecSig);
  
  console.log({
    chainId: encodeHex(chainId),
    unsignedTx: encodeHex(unsignedTx),
    hashUnsignedTx: encodeHex(hashUnsignedTx),
    v: encodeHex(v),
    r: encodeHex(r),
    s: encodeHex(s),
    address0: encodeHex(address0),
    address1: encodeHex(address1),
  });
  
  let encoded0 = rlp.encode([nonce, gasPrice, gasLimit, to, value, data, v, r, s]);
  
  let decoded = rlp.decode(encoded0);
  let hexDecoded = mapDecoded(data => encodeHex(data))(decoded);
  let encoded1 = rlp.encode(decoded);
  
  console.log(hexDecoded);
  console.log({
    encoded0: encodeHex(encoded0),
    encoded1: encodeHex(encoded1),
  });
}

function f1() {
  let unsignedTx: ethers.utils.UnsignedTransaction = {
    nonce: Number(encodeHex(nonce)),
    gasPrice: encodeHex(gasPrice),
    gasLimit: encodeHex(gasLimit),
    to: encodeHex(to),
    value: encodeHex(value),
    data,
    chainId: Number(encodeHex(chainId)),
  };
  let serializedTx = decodeHex(ethers.utils.serializeTransaction(unsignedTx));
  console.log(encodeHex(serializedTx));
  let sk = new ethers.utils.SigningKey(privKey);
  let sig = sk.signDigest(keccak256(serializedTx));
  console.log(sig);
  serializedTx = decodeHex(ethers.utils.serializeTransaction(unsignedTx, sig));
  console.log(encodeHex(serializedTx));
}