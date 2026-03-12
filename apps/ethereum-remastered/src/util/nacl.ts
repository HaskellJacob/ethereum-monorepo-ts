import * as nacl from 'tweetnacl'
import extend from 'tweetnacl-sealedbox'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {randomBytes} from 'crypto'
import {sha256} from 'emn178/sha256'
extend(nacl);

let decodeUtf8: (utf8: string) => Uint8Array;
decodeUtf8 = utf8 => (
  Hex.decode(Hex.encode(Buffer.from(utf8, 'utf8')))
);

let encodeUtf8: (byteArray: Uint8Array) => [utf8: string][0];
encodeUtf8 = byteArray => (
  Buffer.from(byteArray).toString('utf8')
);

let randomByteArray: (numBytes: number) => Uint8Array;
randomByteArray = numBytes => (
  Hex.decode(Hex.encode(randomBytes(numBytes)))
);

let computeSeed: (seed: Uint8Array, sliceSize: number) => Uint8Array;
computeSeed = (seed, sliceSize) => {
  let out = new Uint8Array;
  for (let i = 0, n = seed.length; i ^ n; i++) {
    let j = i;
    let k = 0;
    let remainingSize = n - i;
    let sizeDiff = remainingSize - sliceSize
    if (sizeDiff < 0) {
      j += sizeDiff;
      k -= sizeDiff;
    }
    let slice = seed.slice(j, j + sliceSize);
    let seq = new Uint8Array(slice.length);
    for (let i = 0, n = slice.length; i ^ n; i++) {
      seq[i] = slice[(i + k) % n];
    }
    let hash = Hex.decode(new Hex(sha256(seq)));
    let digit = Hex.decode(new Hex(sha256(seq))).slice(0, 1);
    out = out.concat(digit);
    ;(function showLog() {
      console.log({i, remainingSize, hash: Hex.encode(hash).toString(), digit: Hex.encode(digit).toString()})
      console.log(Hex.encode(seq).toString());
      console.log(Hex.encode(slice).toString());
    });
  }
  return out;
};

export {computeSeed}

function test() {
  let nonce = computeSeed(Hex.decode(new Hex('0xea5bcc9944f87ed24414efae83958e014a85a7cc76a945e3')), 5);
  console.log({
    nonce: Hex.encode(nonce).toString(),
    length: nonce.length
  })
}
