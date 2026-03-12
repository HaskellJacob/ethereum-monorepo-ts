import * as rlp from 'rlp'
import * as secp256k1 from '../util/secp256k1'
import {abi, keccak256, bytes, bytes4} from '../util/abi'
import {decodeHex, encodeHex, numberToHex, Hex} from '../util/hex'
import {encodeGethSign, encodePersonalSign} from '../util/eth-sign'
import * as tx from '../util/tx'
import bigInt from 'big-integer'
type bigInt = bigInt.BigInteger;

let privKey = decodeHex('5448676e15ecbd999a424ad4718edb111a921ae943954dd57a5348a8f0e379a5');
let nonce = bigInt('01', 16);
let gasPrice = bigInt(1e9);
let gasLimit = bigInt(123e3);
let to = decodeHex('0x966c796179e26739026c02D1118ae689DC5791A5');
let value = bigInt('00', 16);
let data = decodeHex('0x9b19251a0000000000000000000000008a25Bc4cDDC9DCe72E150DffADece41A94bb912f');
let chainId = bigInt(1337);

let key = secp256k1.ec.keyFromPrivate(privKey);
let pubKey = key.getPublic();
let address0 = secp256k1.computeAddress(pubKey);

let unsignedTx = tx.newUnsigned({ nonce, gasPrice, gasLimit, to, value, data, chainId });
let sig = tx.sign(unsignedTx, privKey);
;(function testWrongSig() {
  sig.v = tx.encodeSigVWithChainId(sig.v, bigInt(unsignedTx.chainId));
})();
let address1 = tx.recoverSignerAddress(unsignedTx, sig);
let {v, r, s} = sig;
let serializedSignedTx = tx.serialize(tx.newSigned(unsignedTx, v, r, s));

console.log({
  address0: encodeHex(address0),
  address1: encodeHex(address1),
  serializedSignedTx: encodeHex(serializedSignedTx),
});