import '../polyfill/Uint8Array'
import {numberToHex as _numberToHex, encodeHex, decodeHex as _decodeHex} from './encode'

let decodeHex = ((decodeHex): typeof decodeHex => (
  hex => (
    //console.log({hex}),
    decodeHex(hex.replace(/^0x/, ''))
  )
))(_decodeHex);
let numberToHex = (value: number): Hex => {
  let hex = _numberToHex(value);
  if (hex.length % 2 == 1)
    hex = `0${hex}`;
  return hex;
}

type Bits = 8 | 16 | 24 | 32 | 64 | 128 | 160 | 256;
type Hex = string;
interface AbiType {
  abiType: string;
  abiValue: any;
  toString: (this: this) => string;
}
declare namespace AbiType {
  interface Dynamic extends AbiType {
    dynamic: true;
  }
  interface Static extends AbiType {
    dynamic: false;
  }
  type Union = Tuple | Bytes | String | DynamicArray | StaticArray | Int_ | Uint_ | Int | Uint | Address | Bytes_ | Bool;

  interface Tuple extends AbiType {
    abiType: 'tuple';
    abiValue: AbiType[];
    length: Uint;
  }

  interface Bytes extends AbiType.Dynamic {
    abiType: 'bytes';
    length: Uint;
    abiValue: Uint8Array;
  }
  interface String extends AbiType.Dynamic {
    abiType: 'string';
    length: Uint;
    abiValue: string;
  }
  interface DynamicArray<TType extends AbiType = AbiType> extends AbiType.Dynamic {
    elemType: TType;
    abiType: 'T[]';
    abiValue: TType[];
  }
  interface StaticArray0<TType extends AbiType.Dynamic> extends AbiType.Dynamic {
    elemType: TType;
    length: Uint;
    abiType: 'T[N]';
    abiValue: TType[];
  }
  interface StaticArray1<TType extends AbiType.Static> extends AbiType.Static {
    elemType: TType;
    length: Uint;
    abiType: 'T[N]';
    abiValue: TType[];
  }
  type StaticArray<TType extends AbiType = AbiType> = (
    TType extends AbiType.Dynamic ?
    StaticArray0<TType> :
    TType extends AbiType.Static ?
    StaticArray1<TType> :
    never
  );

  interface Int_<N extends Bits = Bits, UseNewType extends boolean = false> extends AbiType.Static {
    abiType: UseNewType extends true ? string : 'int<N>';
    bits: N;
    abiValue: Hex;
  }
  interface Uint_<N extends Bits = Bits, UseNewType extends boolean = false> extends AbiType.Static {
    abiType: UseNewType extends true ? string : 'uint<N>';
    bits: N;
    abiValue: Hex;
  }
  interface Address extends Uint_<160, true> {
    abiType: 'address';
  }
  interface Int extends Int_<256> {
  }
  interface Uint extends Uint_<256> {
  }
  interface Bool extends Uint_<8, true> {
    abiType: 'bool';
    abiValue: '0x00' | '0x01';
  }
  interface Bytes_<N extends number = number> extends AbiType.Static {
    abiType: 'bytes<N>';
    abiValue: Uint8Array;
  }
}
let Tuple = (...values: AbiType[]): AbiType.Tuple => ({
  abiType: 'tuple',
  abiValue: values,
  length: Uint(numberToHex(values.length)),
  toString: function (this) {
    let {abiType, length, abiValue} = this;
    return `AbiType(abiType="${abiType}",length="${length.toString()}",abiValue="${abiValue}")`;
  }
});
let isTuple = (type: AbiType): type is AbiType.Tuple => (
  type.abiType === 'tuple'
);
let Bytes = (hex: string): AbiType.Bytes => {
  let bytes = decodeHex(hex.replace(/^0x/, ''));
  
  return {
    dynamic: true,
    abiType: 'bytes',
    abiValue: bytes,
    length: Uint(numberToHex(bytes.length)),
    toString: function (this) {
      let {abiType, length, abiValue} = this;
      return `AbiType(abiType="${abiType}",length="${length.toString()}",abiValue="${abiValue}")`;
    }
  };
};
let isBytes = (type: AbiType): type is AbiType.Bytes => (
  type.abiType === 'bytes'
);
let isString = (type: AbiType): type is AbiType.String => (
  type.abiType === 'string'
);
let isDynamicArray = (type: AbiType): type is AbiType.DynamicArray<AbiType> => (
  type.abiType === 'T[]'
);
let isStaticArray = (type: AbiType): type is AbiType.StaticArray<AbiType> => (
  type.abiType === 'T[N]'
);
let isInt_ = (type: AbiType): type is AbiType.Int_<Bits> => (
  type.abiType === 'int<N>'
);
let Uint_ = <N extends Bits>(bits: N, value: Hex): AbiType.Uint_<N> => ({
  dynamic: false,
  abiType: 'uint<N>',
  abiValue: value,
  bits,
  toString: function (this) {
    let {abiType, bits, abiValue} = this;
    return `AbiType(abiType="${abiType}",bits="${bits}",abiValue="${abiValue}")`;
  }
});
let Uint = (value: Hex) => Uint_(256, value);
let isUint_ = (type: AbiType): type is AbiType.Uint_<Bits> => (
  type.abiType === 'uint<N>'
);
let isAddress = (type: AbiType): type is AbiType.Address => (
  type.abiType === 'address'
);
let isBool = (type: AbiType): type is AbiType.Bool => (
  type.abiType === 'bool'
);
let isBytes_ = (type: AbiType): type is AbiType.Bytes_ => (
  type.abiType === 'bytes<N>'
);

let isDynamic: (type: AbiType) => boolean;
isDynamic = type => {
  if (isTuple(type)) {
    let dynamic = false;
    for (let i = 0, n = type.abiValue.length; i ^ n; i++) {
      if (dynamic = isDynamic(type.abiValue[i]))
        break;
    }
    return dynamic;
  }
  if (isBytes(type)) {
    return type.dynamic;
  }
  if (isString(type)) {
    return type.dynamic;
  }
  if (isDynamicArray(type)) {
    return true;
  }
  if (isStaticArray(type)) {
    return false;
  }
  if (isInt_(type)) {
    return type.dynamic;
  }
  if (isUint_(type)) {
    return type.dynamic;
  }
  if (isAddress(type)) {
    return type.dynamic;
  }
  if (isBool(type)) {
    return type.dynamic;
  }
  if (isBytes_(type)) {
    return type.dynamic;
  }
  return false;
}

// the number of bytes in a binary string
let len: (a: string) => number;

let abiEncode: (type: AbiType) => [encodedData: Uint8Array][0];
abiEncode = type => {
  if (isTuple(type)) {
    let head = (types: AbiType[], i: number): Uint8Array => (
      isDynamic(types[i]) ?
      (function () {
        return abiEncode(Uint(numberToHex(types.length + i + 1)))
        let a = new Uint8Array();
        for (let j = 0, n = types.length; j ^ n; j++) {
          a = a.concat(head(types, j));
        }
        for (let j = 0; j ^ i; j++) {
          a = a.concat(tail(types, j));
        }
        return abiEncode(Uint(numberToHex(a.length)));
      })() :
      abiEncode(types[i])
    );
    let tail = (types: AbiType[], i: number): Uint8Array => (
      isDynamic(types[i]) ?
      abiEncode(types[i]) :
      new Uint8Array()
    );
    let a = new Uint8Array();
    for (let i = 0, n = type.abiValue.length; i ^ n; i++) {
      a = a.concat(head(type.abiValue, i));
    }
    for (let i = 0, n = type.abiValue.length; i ^ n; i++) {
      a = a.concat(tail(type.abiValue, i));
    }
    return a;
  }
  if (isBytes(type)) {
    let a = abiEncode(type.length);
    let b = type.abiValue;
    let n = a.length + b.length;
    n = 32 - (n % 32);
    return new Uint8Array().concat(a).concat(b).concat(new Uint8Array(n).fill(0));
  }
  if (isString(type)) {
    
  }
  if (isDynamicArray(type)) {
    
  }
  if (isStaticArray(type)) {
    
  }
  if (isInt_(type)) {
    
  }
  if (isUint_(type)) {
    let a = decodeHex(type.abiValue);
    return a.lpadMultiples(32);
  }
  if (isAddress(type)) {
    
  }
  if (isBool(type)) {
    
  }
  if (isBytes_(type)) {
    
  }
  throw new Error(`The abi type "${type}" is not supported in this homemade encoder.`);
};

console.log(
  encodeHex(
    abiEncode(Tuple(
      Bytes('0xab4412'),
      Bytes('22'),
    ))
  )
)