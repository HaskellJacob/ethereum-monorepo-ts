import {Buffer} from 'buffer'
import * as fs from 'fs'
import * as utf8 from '../util/utf8'
import * as hex from '../util/hex'
import {$} from '@packages/core'

type Alphabet = 0 | 1 | 2 | 3 | 4;
let goog = {
  crypt: {
    base64: {
      Alphabet: {
        /** Section 4 "base64". */
        DEFAULT: 0 as 0,
        /** Section 4 "base64", omitting padding per Section 3.2. */
        NO_PADDING: 1 as 1,
        /** Section 5 "base64url". */
        WEBSAFE: 2 as 2,
        /** Like WEBSAFE, but with non-standard '.' padding character. */
        WEBSAFE_DOT_PADDING: 3 as 3,
        /** Section 5 "base64url", omitting padding per Section 3.2. */
        WEBSAFE_NO_PADDING: 4 as 4,
      },
      byteToCharMaps_: {} as Record<Alphabet, string[]>,
      charToByteMap_: null as Record<string, number> | null,
      DEFAULT_ALPHABET_COMMON_: (
        'ABCDEFGHIJKLMNOPQRSTUVWXYZ' +
        'abcdefghijklmnopqrstuvwxyz' +
        '0123456789'
      ),
    }
  }
}

let base64Encode = (function () {
  function init() {
    if (goog.crypt.base64.charToByteMap_) {
      return;
    }
    goog.crypt.base64.charToByteMap_ = {};
  
    // We want quick mappings back and forth, so we precompute encoding maps.
  
    var commonChars = goog.crypt.base64.DEFAULT_ALPHABET_COMMON_.split('');
    var specialChars = [
      '+/=',  // DEFAULT
      '+/',   // NO_PADDING
      '-_=',  // WEBSAFE
      '-_.',  // WEBSAFE_DOT_PADDING
      '-_',   // WEBSAFE_NO_PADDING
    ];
  
    for (var i = 0; i < 5; i++) {
      // `i` is each value of the `goog.crypt.base64.Alphabet` enum
      var chars = commonChars.concat(specialChars[i].split(''));
  
      // Sets byte-to-char map
      goog.crypt.base64
          .byteToCharMaps_[i] =
          chars;
  
      // Sets char-to-byte map
      for (var j = 0; j < chars.length; j++) {
        var char = chars[j];
  
        var existingByte = goog.crypt.base64.charToByteMap_[char];
        if (existingByte === undefined) {
          goog.crypt.base64.charToByteMap_[char] = j;
        } else if (existingByte !== j) {
          throw new Error();
        }
      }
    }
  }
  return function(input: Uint8Array, alphabet: Alphabet = goog.crypt.base64.Alphabet.DEFAULT) {
    init();
  
    const byteToCharMap = goog.crypt.base64.byteToCharMaps_[alphabet];
    const output = new Array<string>(Math.floor(input.length / 3));
    const paddingChar = byteToCharMap[64] || '';
  
    // Add all blocks for which we have four output bytes.
    let inputIdx = 0;
    let outputIdx = 0;
    for (; inputIdx < input.length - 2; inputIdx += 3) {
      const byte1 = input[inputIdx];
      const byte2 = input[inputIdx + 1];
      const byte3 = input[inputIdx + 2];
  
      const outChar1 = byteToCharMap[byte1 >> 2];
      const outChar2 = byteToCharMap[((byte1 & 0x03) << 4) | (byte2 >> 4)];
      const outChar3 = byteToCharMap[((byte2 & 0x0F) << 2) | (byte3 >> 6)];
      const outChar4 = byteToCharMap[byte3 & 0x3F];
  
      output[outputIdx++] = ((('' + outChar1) + outChar2) + outChar3) + outChar4;
    }
  
    // Add our trailing block, in which case we can skip computations relating to
    // byte3/outByte4.
    let byte2 = 0;
    let outChar3 = paddingChar;
    switch (input.length - inputIdx) {
      case 2:
        byte2 = input[inputIdx + 1];
        outChar3 = byteToCharMap[(byte2 & 0x0F) << 2] || paddingChar;
        // fall through.
      case 1:
        const byte1 = input[inputIdx];
        const outChar1 = byteToCharMap[byte1 >> 2];
        const outChar2 = byteToCharMap[((byte1 & 0x03) << 4) | (byte2 >> 4)];
  
        output[outputIdx] =
            ((('' + outChar1) + outChar2) + outChar3) + paddingChar;
        // fall through.
      default:
        // We've ended on a block, so we have no more bytes to encode.
    }
  
    return output.join('');
  };
})();

let keystore = fs.readFileSync('ethereum-keystore.json');
let base64Keystore = keystore.toString('base64');
let base64KeystoreUtf8 = (
  $.applyL(keystore)
  ($.applyR(utf8.encode))
  ($.applyR(utf8.decode))
  (_ => base64Encode(_))
  //(_ => Buffer.from(_).toString('base64'))
);
let decodedKeystore = Buffer.from(base64Keystore, 'base64');
console.log({base64Keystore, base64KeystoreUtf8})
fs.writeFileSync('a.json', decodedKeystore);