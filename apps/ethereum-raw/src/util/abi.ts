import {decodeHex, encodeHex, numberToHex, Hex} from './hex'
import '../polyfill/Uint8Array'
import {keccak256 as sha3_256} from 'emn178/sha3'
import bigInt from 'big-integer'
type bigInt = bigInt.BigInteger;

let bytes = (utf8: string): Uint8Array => (
  Buffer.from(utf8, 'utf8')
);

let bytes4: (data: Uint8Array) => Uint8Array;
bytes4 = data => data.subarray(0, 4);

let keccak256: (data: Uint8Array) => Uint8Array;
keccak256 = data => (
  decodeHex(sha3_256(data))
);

let encodeFunctionSelector: (functionAbi: string) => Uint8Array;
encodeFunctionSelector = abi => (
  bytes4(keccak256(bytes(abi)))
);

let encodeFunctionSignature: (functionName: string, functionArgs: Abi) => Uint8Array;
encodeFunctionSignature = (functionName, functionArgs) => {
  let abi = `${functionName}${functionArgs.toAbiString()}`;
  return encodeFunctionSelector(abi).concat(encode(functionArgs));
};

let encode: (unit: Abi) => Uint8Array;
encode = unit => {
  if (Abi.isTuple(unit)) {
    let T = unit.value;
    let head: (T: Abi[], i: number) => Uint8Array;
    head = (T, i) => {
      let Ti = T[i];
      return (
        isStatic(Ti) ?
        encode(Ti) :
        (function () {
          let len = T.length << 5;
          for (let j = 0; j ^ i; j++) {
            len += tail(T, j).length;
          }
          return encode(Abi.Uint(bigInt(len)));
        })()
      );
    };
    let tail: (T: Abi[], i: number) => Uint8Array;
    tail = (function () {
      let caches: (Uint8Array | null)[] = new Array(T.length).fill(null);
      return (T, i) => {
        let cache = caches[i];
        if (cache !== null)
          return cache;
        let Ti = T[i];
        return caches[i] = (
          isStatic(Ti) ?
          new Uint8Array() :
          encode(Ti)
        );
      };
    })();
    let a = new Uint8Array();
    for (let i = 0, n = T.length; i ^ n; i++) {
      a = a.concat(head(T, i));
    }
    for (let i = 0, n = T.length; i ^ n; i++) {
      a = a.concat(tail(T, i));
    }
    return a;
  }
  if (Abi.isString(unit)) {
    return encode(Abi.Bytes(encodeHex(unit.value)));
  }
  if (Abi.isBytes(unit)) {
    let a = encode(Uint(bigInt(unit.value.length)));
    let b = unit.value;
    let n = a.length + b.length;
    n = 32 - (n % 32);
    return new Uint8Array().concat(a).concat(b).concat(new Uint8Array(n).fill(0));
  }
  if (
    Abi.isUint_B(unit) ||
    Abi.isUint(unit) ||
    Abi.isAddress(unit)
  ) {
    return unit.value.lpad(32);
  }
  if (Abi.isStaticArray(unit)) {
    return encode(Abi.Tuple(...unit.value));
  }
  if (Abi.isDynamicArray(unit)) {
    return new Uint8Array().concat(encode(Abi.Uint(bigInt(unit.value.length)))).concat(encode(Abi.Tuple(...unit.value)));
  }
  if (Abi.isBool(unit)) {
    return encode(Abi.Uint_B(8)(bigInt(encodeHex(unit.value, false), 16)));
  }
  if (Abi.isBytes_B(unit)) {
    return new Uint8Array().concat(unit.value).rpad(32);
  }
  throw new Error(`The abi type "${unit.type.name}" is not supported in the abi encoder.`);
}

type Bits = 8 | 16 | 24 | 32 | 64 | 128 | 160 | 256;

type AbiName<T extends string = never> = string | T;
interface AbiType {
  name: AbiName;
}
declare namespace AbiType {
  interface Tuple extends AbiType {
    name: AbiName<'(T1,...,Tn)'>;
  }
  interface Bytes extends AbiType {
    name: AbiName<'bytes'>;
  }
  interface String extends AbiType {
    name: AbiName<'string'>;
  }
  interface DynamicArray extends AbiType {
    name: AbiName<'T[]'>;
  }
  interface StaticArray extends AbiType {
    name: AbiName<'T[n]'>;
  }
  interface Uint_B extends AbiType {
    name: AbiName<'uint<b>'>;
  }
  interface Uint extends Uint_B {
  }
  interface Int_B extends AbiType {
    name: AbiName<'int<b>'>;
  }
  interface Int extends Int_B {
  }
  interface Address extends AbiType {
    name: AbiName<'address'>;
  }
  interface Bool extends AbiType {
    name: AbiName<'bool'>;
  }
  interface Bytes_B extends AbiType {
    name: AbiName<'bytes<b>'>;
  }
}
interface Abi<
  TType extends AbiType = AbiType,
  TValue extends Uint8Array | Abi[] = any
> {
  type: TType;
  value: TValue;
  toString: (this: this) => string;
  toAbiString: (this: this) => string;
}
declare namespace Abi {
  type Name<T extends string = never> = AbiName<T>;
  type Type = AbiType;
  interface Tuple extends Abi<AbiType.Tuple, Abi[]> {
    length: Uint;
  }
  interface Bytes extends Abi<AbiType.Bytes, Uint8Array> {}
  interface String extends Abi<AbiType.String, Uint8Array> {}
  interface DynamicArray extends Abi<AbiType.DynamicArray, Abi[]> {}
  interface StaticArray extends Abi<AbiType.StaticArray, Abi[]> {
    length: Uint;
  }
  interface Uint_B<B extends Bits = Bits> extends Abi<AbiType.Uint_B, Uint8Array> {
    bits: B;
  }
  interface Uint extends Uint_B<256> {
    type: AbiType.Uint;
  }
  interface Int_B<B extends Bits = Bits> extends Abi<AbiType.Int_B, Uint8Array> {
    bits: B;
  }
  interface Int extends Int_B<256> {
    type: AbiType.Int;
  }
  interface Address extends Uint_B<160> {
    type: AbiType.Address;
  }
  interface Bool extends Uint_B<8> {
    type: AbiType.Bool;
  }
  interface Bytes_B<B extends number = number> extends Abi<AbiType.Bytes_B, Uint8Array> {
    bits: B;
  }
  type Union = Tuple | Bytes | String | DynamicArray | StaticArray | Uint_B | Uint | Int_B | Int | Address | Bool | Bytes_B;
}
let AbiType = {
  isTuple: (type: AbiType): type is AbiType.Tuple => (
    type['name'] === '(T1,...,Tn)'
  ),
  isBytes: (type: AbiType): type is AbiType.Bytes => (
    type['name'] === 'bytes'
  ),
  isString: (type: AbiType): type is AbiType.String => (
    type['name'] === 'string'
  ),
  isDynamicArray: (type: AbiType): type is AbiType.DynamicArray => (
    type['name'] === 'T[]'
  ),
  isStaticArray: (type: AbiType): type is AbiType.StaticArray => (
    type['name'] === 'T[n]'
  ),
  isUint_B: (type: AbiType): type is AbiType.Uint_B => (
    type['name'] === 'uint<b>'
  ),
  isUint: (type: AbiType): type is AbiType.Uint => (
    AbiType.isUint_B(type)
  ),
  isInt_B: (type: AbiType): type is AbiType.Int_B => (
    type['name'] === 'int<b>'
  ),
  isInt: (type: AbiType): type is AbiType.Int => (
    AbiType.isInt_B(type)
  ),
  isAddress: (type: AbiType): type is AbiType.Address => (
    type['name'] === 'address'
  ),
  isBool: (type: AbiType): type is AbiType.Bool => (
    type['name'] === 'bool'
  ),
  isBytes_B: (type: AbiType): type is AbiType.Bytes_B => (
    type['name'] === 'bytes<b>'
  ),
};
let Tuple = (...elems: Abi[]): Abi.Tuple => ({
  type: {
    name: '(T1,...,Tn)',
  },
  value: elems,
  toString: function (this) {
    let {type, value, length} = this;
    return `Abi(type="${type.name}",value="${value}",length="${length}")`;
  },
  toAbiString: function (this) {
    return `(${this.value.map(unit => unit.toAbiString()).join(',')})`;
  },
  length: Uint(bigInt(elems.length)),
});
let Bytes = (hex: string): Abi.Bytes => {
  let value = decodeHex(hex);
  return {
    type: {
      name: 'bytes'
    },
    value,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${encodeHex(value)}")`;
    },
    toAbiString: function (this) {
      return 'bytes';
    },
  };
};

let Bytes_B: <B extends number>(bits: B) => (hex: Hex) => Abi.Bytes_B<B>;
Bytes_B = bits => hex => {
  let value = decodeHex(hex);
  return {
    type: {
      name: 'bytes<b>'
    },
    value,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${encodeHex(value)}")`;
    },
    toAbiString: function (this) {
      return `bytes${this.bits}`;
    },
    bits,
  };
};

let String: (utf8: string) => Abi.String;
String = utf8 => {
  let bytes = Buffer.from(utf8, 'utf8');
  return {
    type: {
      name: 'string'
    },
    value: bytes,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${Buffer.from(value).toString('utf8')}")`;
    },
    toAbiString: function (this) {
      return 'string';
    },
  };
};

let Uint_B: <B extends Bits>(bits: B) => (number: bigInt | Hex) => Abi.Uint_B<B>;
Uint_B = bits => number => ({
  type: {
    name: 'uint<b>',
  },
  value: decodeHex(numberToHex(bigInt.isInstance(number) ? number : bigInt(number.replace(/^0x/, ''), 16))),
  toString: function (this) {
    let {type, value, bits} = this;
    return `Abi(type="${type.name}",value="${value}",bits="${bits}")`;
  },
  toAbiString: function (this) {
    return `uint${this.bits}`;
  },
  bits,
});

let Uint = Uint_B(256);

let Bool: (flag: boolean) => Abi.Bool;
Bool = flag => ({
  type: {
    name: 'bool'
  },
  value: new Uint8Array([flag ? 0x01 : 0x00]),
  toString: function (this) {
    let {type, value} = this;
    return `AbiType(type="${type}",value="${Buffer.from(value).toString('utf8')}")`;
  },
  toAbiString: function (this) {
    return 'bool';
  },
  bits: 8,
});

let DynamicArray: (...elems: Abi[]) => Abi.DynamicArray;
DynamicArray = (...elems) => {
  if (elems.length == 0)
    throw new TypeError('DynamicArray cannot have no elements');
  return {
    type: {
      name: 'T[]'
    },
    value: elems,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${value.map(_ => _.toString())}")`;
    },
    toAbiString: function (this) {
      return `${this.value[0].toAbiString()}[]`;
    },
  };
};

let EmptyDynamicArray: (elem: Abi) => Abi.DynamicArray;
EmptyDynamicArray = elem => ({
  type: {
    name: 'T[]'
  },
  value: [],
  toString: function (this) {
    let {type} = this;
    return `AbiType(type="${type}",value="")`;
  },
  toAbiString: function (this) {
    return `${elem.toAbiString()}[]`;
  },
});

let StaticArray: (...elems: Abi[]) => Abi.StaticArray;
StaticArray = (...elems) => {
  if (elems.length == 0)
    throw new TypeError('StaticArray cannot have no elements');
  return {
    type: {
      name: 'T[n]'
    },
    value: elems,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${value.map(_ => _.toString())}")`;
    },
    toAbiString: function (this) {
      return `${this.value[0].toAbiString()}[${this.length}]`;
    },
    length: Uint(bigInt(elems.length)),
  };
};

let Address: (hex: Hex) => Abi.Address;
Address = hex => {
  let Address = Uint_B(160)(bigInt(hex.replace(/^0x/, ''), 16)) as Abi.Address;
  Address.type = {
    name: 'address',
  };
  Address.toAbiString = function (this) {
    return 'address';
  };
  return Address;
};

let isDynamic: (unit: Abi) => boolean;
isDynamic = unit => {
  if (Abi.isTuple(unit)) {
    let elems = unit.value;
    for (let i = 0, n = elems.length; i ^ n; i++) {
      if (isDynamic(elems[i]))
        return true;
    }
  }
  if (
    Abi.isBytes(unit) ||
    Abi.isDynamicArray(unit)
  ) {
    return true;
  }
  if (Abi.isStaticArray(unit)) {
    if (unit.value.length == 0)
      return false;
    return isDynamic(unit.value[0]);
  }
  return false;
};

let isStatic: typeof isDynamic;
isStatic = unit => !isDynamic(unit);

let Abi_ = {
  Tuple,
  Bytes: Bytes('0x'),
  String: String(''),
  DynamicArray,
  EmptyDynamicArray,
  StaticArray,
  Uint_B: <B extends Bits>(bits: B) => Uint_B(bits)(bigInt(0)),
  Uint: Uint(bigInt(0)),
  Address: Address(encodeHex(new Uint8Array(20).fill(0xff))),
  Bool: Bool(true),
  Bytes_B: <B extends Bits>(bits: B) => Bytes_B(bits)('0x'),
};
let Abi = {
  isDynamic,
  isStatic,
  Tuple,
  isTuple: (unit: Abi): unit is Abi.Tuple => (
    AbiType.isTuple(unit.type) 
  ),
  Bytes,
  isBytes: (unit: Abi): unit is Abi.Bytes => (
    AbiType.isBytes(unit.type) 
  ),
  String,
  isString: (unit: Abi): unit is Abi.String => (
    AbiType.isString(unit.type) 
  ),
  DynamicArray,
  EmptyDynamicArray,
  isDynamicArray: (unit: Abi): unit is Abi.DynamicArray => (
    AbiType.isDynamicArray(unit.type) 
  ),
  StaticArray,
  isStaticArray: (unit: Abi): unit is Abi.StaticArray => (
    AbiType.isStaticArray(unit.type) 
  ),
  Uint_B,
  isUint_B: (unit: Abi): unit is Abi.Uint_B => (
    AbiType.isUint_B(unit.type) 
  ),
  Uint,
  isUint: (unit: Abi): unit is Abi.Uint => (
    AbiType.isUint(unit.type) 
  ),
  isInt_B: (unit: Abi): unit is Abi.Int_B => (
    AbiType.isInt_B(unit.type) 
  ),
  isInt: (unit: Abi): unit is Abi.Int => (
    AbiType.isInt(unit.type) 
  ),
  Address,
  isAddress: (unit: Abi): unit is Abi.Address => (
    AbiType.isAddress(unit.type) 
  ),
  Bool,
  isBool: (unit: Abi): unit is Abi.Bool => (
    AbiType.isBool(unit.type) 
  ),
  Bytes_B,
  isBytes_B: (unit: Abi): unit is Abi.Bytes_B => (
    AbiType.isBytes_B(unit.type) 
  ),
  _: Abi_,
  encode,
  encodeFunctionSelector,
  encodeFunctionSignature,
};
let abi = Abi;

export {
  bytes,
  bytes4,
  keccak256,
  Abi,
  abi,
}