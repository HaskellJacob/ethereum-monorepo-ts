import '../polyfill/Uint8Array'
import {decodeHex, encodeHex, numberToHex, Hex} from '../util/hex'
import * as secp256k1 from '../util/secp256k1'
import {encodeEthereum, encodeGethSign, encodePersonalSign} from '../util/eth-sign'
import {abi, bytes, keccak256} from '../util/abi'

function sign(mode: 'personal_sign' | 'geth_sign') {
  let utf8Message = 'Michael Myers kills?';
  let privKey = decodeHex('98a366f9e28b83bd00923bbfcaddf86818038f2801e24e672ec1e255ee4ff76a');

  let key = secp256k1.ec.keyFromPrivate(privKey);
  let pubKey = key.getPublic();
  let address0 = secp256k1.computeAddress(pubKey);
  let message = bytes(utf8Message);
  let encodedMessage = (mode === 'geth_sign'? encodeGethSign : encodePersonalSign)(message);
  encodedMessage = keccak256(encodedMessage);

  let ecSig = key.sign(encodedMessage, {canonical: true});
  let {v, r, s, rsv} = secp256k1.joinSignature(ecSig);
  let address1 = secp256k1.recoverAddress(encodedMessage, ecSig);

  console.log({
    v: encodeHex(v),
    r: encodeHex(r),
    s: encodeHex(s),
    rsv: encodeHex(rsv),
  });

  console.log({
    encodedMessage: encodeHex(encodedMessage),
    privKey: encodeHex(privKey),
    address0: encodeHex(address0),
    address1: encodeHex(address1),
  });
}

function verifyPersonalSign() {
  let address0 = decodeHex('0xeA4670049dA40eE2e0C421ec127188F64af6E557');
  let utf8Message = 'Altco 14.07.23_KYCSwisstronik_MJ';
  let hexSignature = '0xb60b5eca4ff40a0ec47ad3cd212491fe14a6b79871fa41c321a8047c4e0945942811756f8f3c13a08646b01ba027e868484927eb3d3d76c9ef39af0f18df02391b';
  let message = bytes(utf8Message);
  let encodedMessage = keccak256(encodePersonalSign(message));
  let ecSig = secp256k1.splitSignature(decodeHex(hexSignature))
  let address1 = secp256k1.recoverAddress(encodedMessage, ecSig);

  console.log({
    address0: encodeHex(address0),
    address1: encodeHex(address1),
  })
}

sign('geth_sign');
//verifyPersonalSign();