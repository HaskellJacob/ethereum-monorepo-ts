import * as rlp from 'rlp'
import * as secp256k1 from './secp256k1'
import {abi, keccak256, bytes, bytes4} from './abi'
import {decodeHex, encodeHex, numberToHex, Hex} from './hex'
import {encodeGethSign, encodePersonalSign} from './eth-sign'
import bigInt from 'big-integer'
type bigInt = bigInt.BigInteger;

interface BaseTransaction {
  nonce: bigInt;
  gasPrice: bigInt;
  gasLimit: bigInt;
  to: Uint8Array;
  value: bigInt;
  data: Uint8Array;
  chainId: bigInt;
}
interface UnsignedTransaction extends BaseTransaction {
  type: 'unsigned';
}
interface SignedTransaction extends BaseTransaction {
  type: 'signed';
  v: Uint8Array;
  r: Uint8Array;
  s: Uint8Array;
}
type Transaction = UnsignedTransaction | SignedTransaction;

let serializeTransaction: (tx: Transaction) => Uint8Array;
serializeTransaction = tx => {
  let nonce = decodeHex(numberToHex(tx.nonce));
  let gasPrice = decodeHex(numberToHex(tx.gasPrice));
  let gasLimit = decodeHex(numberToHex(tx.gasLimit));
  let value = decodeHex(numberToHex(tx.value));
  let chainId = decodeHex(numberToHex(tx.chainId));
  let {to, data} = tx;
  let v = chainId, r = decodeHex('0x'), s = decodeHex('0x');
  if (tx.type === 'signed') {
    v = tx.v;
    r = tx.r;
    s = tx.s;
  }
  return rlp.encode([nonce, gasPrice, gasLimit, to, value, data, v, r, s]);
}

interface Signature {
  v: Uint8Array;
  r: Uint8Array;
  s: Uint8Array;
  rsv: Uint8Array;
}
let signTransaction: (tx: UnsignedTransaction, privKey: Uint8Array) => Signature;
signTransaction = (tx, privKey) => {
  let key = secp256k1.ec.keyFromPrivate(privKey);
  let serializedTx = serializeTransaction(tx);
  //serializedTx = keccak256(encodeGethSign(serializedTx));// wrong
  serializedTx = keccak256(serializedTx);// correct
  let ecSig = key.sign(serializedTx, {canonical: true});
  let {v, r, s, rsv} = secp256k1.joinSignature(ecSig);
  (() => {
    // v1 = (v0 = 27 | 28) + chainId * 2 + 8
    // v += chainId * 2 + 8
    let _v = bigInt(encodeHex(v, false), 16);
    _v = _v.plus(tx.chainId.times(2).plus(8));
    v = decodeHex(_v.toString(16));
  })();
  return {v, r, s, rsv};
};

let recoverSignerAddress: (tx: UnsignedTransaction, sig: Pick<Signature, 'v' | 'r' | 's'> | Signature['rsv']) => [address: Uint8Array][0];
recoverSignerAddress = (tx, sig) => {
  let rsv = new Uint8Array(0);
  if (sig instanceof Uint8Array) {
    rsv = sig;
  } else {
    let {v, r, s} = sig;
    let _v = bigInt(encodeHex(v, false), 16);
    let {quotient: chainId, remainder} = _v.minus(27).minus(8).divmod(2);
    console.log({
      v: _v.toString(10),
      chainId0: tx.chainId.toString(10),
      chainId1: chainId.toString(10),
    });
    v = new Uint8Array([remainder.eq(0) ? 0x1b : 0x1c]);
    rsv = rsv.concat(r).concat(s).concat(v);
    tx.chainId = chainId;
  }
  let serializedTx = keccak256(serializeTransaction(tx));
  return secp256k1.recoverAddress(serializedTx, secp256k1.splitSignature(rsv));
};

let encodeSigVWithChainId: (v: Uint8Array, chainId: bigInt) => [v: Uint8Array][0];
encodeSigVWithChainId = (v, chainId) => {
  let _v = bigInt(encodeHex(v, false), 16);
  _v = _v.and(1).eq(1) ? bigInt(0x1b) : bigInt(0x1c);
  _v = _v.plus(8).plus(chainId.times(2));
  v = decodeHex(_v.toString(16));
  return v;
};

let hash: (serializedSignedTx: Uint8Array) => Uint8Array;
hash = keccak256;

let newUnsigned: (tx: Omit<UnsignedTransaction, 'type'>) => UnsignedTransaction;
newUnsigned = tx => ({ type: 'unsigned', ...tx });

let newSigned: (tx: UnsignedTransaction, v: Uint8Array, r: Uint8Array, s: Uint8Array) => SignedTransaction;
newSigned = (tx, v, r, s) => ({
  ...tx,
  type: 'signed',
  v, r, s,
});

export {
  serializeTransaction,
  serializeTransaction as serialize,
  signTransaction,
  signTransaction as sign,
  recoverSignerAddress,
  encodeSigVWithChainId,
  hash,
  newUnsigned,
  newSigned,
  UnsignedTransaction,
  SignedTransaction,
  Transaction,
  Signature,
}