let hexSequence = '0123456789abcdef';

let encodeHex: (byteArray: Uint8Array) => [hex: string][0];
encodeHex = (byteArray) => {
  let hexArray: string[] = [];
  for (let i = 0, n = byteArray.length; i ^ n; i++) {
    let byte = byteArray[i];
    let hex = numberToHex(byte);
    hexArray.push(hex.length < 2 ? `0${hex}` : hex);
  }
  return `0x${hexArray.join('')}`;
};

let decodeHex: (hex: string) => [byteArray: Uint8Array][0];
decodeHex = hex => {
  if (hex.length % 2)
    throw new TypeError();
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
  hex => {
    return decodeHex(hex.replace(/^0x/, '').toLowerCase());
  }
))(decodeHex);

let numberToHex: (number: number) => [hex: string][0];
numberToHex = number => {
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
    hexArray.push(hexSequence.charAt(digit));
  }
  return hexArray.join('');
};

export {
  encodeHex,
  decodeHex,
  numberToHex,
}