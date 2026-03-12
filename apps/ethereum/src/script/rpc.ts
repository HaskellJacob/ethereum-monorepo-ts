import {JsonRpcProvider} from '../util/JsonRpcProvider'
import * as config from '@local/config/common'
import {decodeHex, encodeHex, numberToHex} from '../util/encode'
import {AbiUnit, encodeFunctionSignature, keccak256} from '../util/AbiEncoder'
import {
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
} from '../util/rlp'
import * as rlp from 'rlp'

let provider = new JsonRpcProvider({
  url: config.jsonRpcProviderUrl,
});

function f0() {
  provider.send('eth_call', [{
    from: null,
    to: '0xb5A5656fdB686200b9fEE0ceC9CcfF1e23fCf761',
    data: encodeHex(encodeFunctionSignature(
      'isWhitelisted',
      AbiUnit.Tuple(
        AbiUnit.Address('0x4Eb8569f7F54Adc86C3C7B93B370e583224E607D'),
      )
    )),
  }, 'latest'])
    .then(console.log, console.error);
}

function f1() {
  provider.send('eth_sendRawTransaction', [
    '0xf88a01843b9aca00830186a094966c796179e26739026c02d1118ae689dc5791a580a49b19251a0000000000000000000000008a25bc4cddc9dce72e150dffadece41a94bb912f820a96a0cb8c553ac220565e7a75bfe2ac098c47ebbdf2de6ca10a7b0dbbe119a63ef502a001be9e0c57b2cf109ca80a716cff6a7dd84469ebbb4d2e371170b679fc7828de'
  ])
    .then(console.log, console.error)
}

function f2() {
  let privKey = decodeHex('9e324e012c7810c01f4c5ed1049f6b5faebeb3bb8cb1c25b52dda5cb48b441fa');
  let key = ec.keyFromPrivate(privKey);
  let pubKey = key.getPublic();
  let address0 = computeAddress(pubKey);

  let nonce = decodeHex('0x01');
  let gasPrice = decodeHex(Number(1e9).toString(16));
  let gasLimit = decodeHex(Number(1e5).toString(16));
  let to = decodeHex('0xb5A5656fdB686200b9fEE0ceC9CcfF1e23fCf761');
  let value = decodeHex('0x');
  let data = decodeHex('0x9b19251a0000000000000000000000004Eb8569f7F54Adc86C3C7B93B370e583224E607D');
  let chainId = decodeHex(numberToHex(1337));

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

  provider.send('eth_sendRawTransaction', [encodeHex(encoded0)])
    .then(console.log, console.error)
}

f0();