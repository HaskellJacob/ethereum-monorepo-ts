import bigInt from 'big-integer'
type bigInt = bigInt.BigInteger;

type Hex = string;
const hexSequence = '0123456789abcdef';

let numberToHex: (number: bigInt, prefix?: boolean) => [hex: Hex][0];
numberToHex = (number, prefix = true) => {
  let hexArray: Hex[] = [];
  let iMaxDigit = bigInt(0);
  let tmpNumber = bigInt(1);
  for (; !number.lt(tmpNumber);) {
		iMaxDigit = iMaxDigit.add(1);
		tmpNumber = tmpNumber.shiftLeft(4);
  }
  if (iMaxDigit.gt(0)) {
    iMaxDigit = iMaxDigit.subtract(1);
		tmpNumber = tmpNumber.shiftRight(4);
  }
	
  for (let iDigit = iMaxDigit; iDigit.geq(0); iDigit = iDigit.subtract(1), tmpNumber = tmpNumber.shiftRight(4)) {
    let {quotient, remainder} = number.divmod(tmpNumber);
		let digit = quotient;
    number = remainder;
    hexArray.push(hexSequence.charAt(digit.toJSNumber()));
  }
  let hex = hexArray.join('');
	return prefix ? `0x${hex}` : hex;
};

let encodeHex: (byteArray: Uint8Array, prefix?: boolean) => [hex: Hex][0];
encodeHex = (byteArray, prefix = true) => {
  let hexArray: Hex[] = [];
  for (let i = 0, n = byteArray.length; i ^ n; i++) {
    let byte = byteArray[i];
    let hex = numberToHex(bigInt(byte), false);
    hexArray.push(hex.length < 2 ? `0${hex}` : hex);
  }
  return `${prefix ? '0x' : ''}${hexArray.join('')}`;
};

let decodeHex: (hex: Hex) => [byteArray: Uint8Array][0];
decodeHex = hex => {
  let byteArray = new Uint8Array(hex.length >> 1);
  for (let i = 0, n = byteArray.length; i ^ n; i++) {
    let j = i << 1;
    let number = 16 * hexSequence.indexOf(hex.charAt(j)) + hexSequence.indexOf(hex.charAt(j + 1));
    byteArray[i] = number;
  }
  return byteArray;
};
decodeHex = (decodeHex => (
  hex => {
    if (hex.length % 2)
      hex = `0${hex}`;
    return decodeHex(hex);
  }
))(decodeHex);
decodeHex = (decodeHex => (
  hex => decodeHex(hex.replace(/^0x/, '').toLowerCase())
))(decodeHex);

let prettyPrintHex: (data: Uint8Array, chunkSize?: number) => void;
prettyPrintHex = (data, chunkSize = 32) => {
  let i = 0, n = data.length;
  let j = n % chunkSize;
  console.log(encodeHex(data.subarray(0, j), false));
  for (i = j; i < n; i += chunkSize) {
    console.log(encodeHex(data.subarray(i, i + chunkSize), false));
  }
};

let chunkify: <T = Uint8Array>(data: Uint8Array, f?: (chunk: Uint8Array) => T) => [chunks: T[]][0];
chunkify = <T = Uint8Array>(data: Uint8Array, f: (chunk: Uint8Array) => T = _ => _ as any) => {
  let chunks: T[] = [];
  let i = 0, n = data.length;
  let j = n % 32;
  chunks.push(f(data.subarray(0, j)));
  for (i = j; i < n; i += 32) {
    chunks.push(f(data.subarray(i, i + 32)));
  }
  return chunks;
}

export {
  Hex,
  bigInt,
	numberToHex,
  numberToHex as fromNumber,
  encodeHex,
  encodeHex as encode,
  decodeHex,
  decodeHex as decode,
  prettyPrintHex,
  prettyPrintHex as prettyPrint,
  chunkify,
}