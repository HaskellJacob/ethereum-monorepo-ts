import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import {T, $} from '@jacob-haskell-curry/core'

class Hex {
  str: T.String;
  constructor (str: T.String) {
    this.str = str;
  }
  decode():
  Uint8Array {
    return Hex.decode(this);
  }
  prettyPrint(chunkSize: T.Int = 32):
  void {
    let data = Hex.decode(this);
    let i = 0, n = data.length;
    let j = n % chunkSize;
    console.log(Hex.encode(data.subarray(0, j)));
    for (i = j; i < n; i += chunkSize) {
      console.log(Hex.encode(data.subarray(i, i + chunkSize)));
    }
  }
  toString():
  T.String {
    return this.str;
  }
  static decode(hex: Hex):
  Uint8Array {
    let decodeHex: (hex: string) => [byteArray: Uint8Array][0];
    decodeHex = hex => {
      if (hex.length % 2)
        throw new TypeError();
      let byteArray = new Uint8Array(hex.length >> 1);
      for (let i = 0, n = byteArray.length; i ^ n; i++) {
        let j = i << 1;
        let number = 16 * Hex.sequence.indexOf(hex.charAt(j)) + Hex.sequence.indexOf(hex.charAt(j + 1));
        byteArray[i] = number;
      }
      return byteArray;
    };
    decodeHex = $.applyL(decodeHex)(decodeHex => hex => {
      if (hex.length % 2)
        hex = `0${hex}`;
      return decodeHex(hex);
    });
    decodeHex = $.applyL(decodeHex)(decodeHex => hex => {
      return decodeHex(hex.replace(/^0x/, '').toLowerCase());
    });
    return decodeHex(hex.str);
  }
  static encode(byteArray: Uint8Array):
  Hex {
    let hexArray: T.String[] = [];
    for (let i = 0, n = byteArray.length; i ^ n; i++) {
      let byte = byteArray[i];
      let hex = Hex.fromNumber(byte).str;
      hexArray.push(hex.length < 2 ? `0${hex}` : hex);
    }
    return new Hex(hexArray.join(''));
  }
  static fromNumber(number: T.Int):
  Hex {
    let hexArray: string[] = [];
    let iMaxDigit = 0;
    let tmpNumber = 1;
    for (; !(number < tmpNumber);) {
      iMaxDigit++;
      tmpNumber <<= 4;
    }
    if (0 < iMaxDigit) {
      iMaxDigit--;
      tmpNumber >>= 4;
    }
    for (let iDigit = iMaxDigit; !(iDigit < 0); iDigit--, tmpNumber >>= 4) {
      let digit = (number / tmpNumber) >> 0;
      number = number % tmpNumber;
      hexArray.push(Hex.sequence.charAt(digit));
    }
    return new Hex(hexArray.join(''));
  }
  static sequence = '0123456789abcdef';
}

export {Hex}
export default Hex