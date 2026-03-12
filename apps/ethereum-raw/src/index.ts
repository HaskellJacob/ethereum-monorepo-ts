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

export {
	numberToHex
}