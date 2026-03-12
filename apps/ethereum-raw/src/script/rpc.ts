import * as rpc from '../util/rpc'
import {encodeHex, decodeHex} from '../util/hex'
import {abi} from '../util/abi'
import bigInt from 'big-integer'
type bigInt = bigInt.BigInteger;

let provider = new rpc.JsonRpcProvider({
  url: 'http://localhost:7545',
});

function f0() {
  provider.eth_call({
    to: decodeHex('0xA535AaED330266cF59be0C671a6EdD1f5F240E06'),
    data: abi.encodeFunctionSignature(
      'isWhitelisted',
      abi.Tuple(
        abi.Address('0xCD0bdA258680557731B25C2Fc0345c282Fe46A8e'),
      )
    ),
  })
    .then(encodeHex)
    .then(console.log);
}
