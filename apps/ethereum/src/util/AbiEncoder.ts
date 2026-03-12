import {decodeHex, encodeHex, numberToHex} from './encode'
import '../polyfill/Uint8Array'
import {keccak256 as sha3_256} from 'emn178/sha3'

type Bits = 8 | 16 | 24 | 32 | 64 | 128 | 160 | 256;
type Hex = string;

type AbiName<T extends string = string> = string | T;
interface AbiType {
  name: string;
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
interface AbiUnit<
  TType extends AbiType = AbiType,
  TValue = any
> {
  type: TType;
  value: TValue;
  toString: (this: this) => string;
  toAbi: (this: this) => string;
}
declare namespace AbiUnit {
  interface Tuple extends AbiUnit<AbiType.Tuple, AbiUnit[]> {
    length: Uint;
  }
  interface Bytes extends AbiUnit<AbiType.Bytes, Uint8Array> {}
  interface String extends AbiUnit<AbiType.String, Uint8Array> {}
  interface DynamicArray extends AbiUnit<AbiType.DynamicArray, AbiUnit[]> {}
  interface StaticArray extends AbiUnit<AbiType.StaticArray, AbiUnit[]> {
    length: Uint;
  }
  interface Uint_B<B extends Bits = Bits> extends AbiUnit<AbiType.Uint_B, Hex> {
    bits: B;
  }
  interface Uint extends Uint_B<256> {
    type: AbiType.Uint;
  }
  interface Int_B<B extends Bits = Bits> extends AbiUnit<AbiType.Int_B, Hex> {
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
    value: '0x00' | '0x01';
  }
  interface Bytes_B<B extends number = number> extends AbiUnit<AbiType.Bytes_B, Uint8Array> {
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
let Tuple = (...elems: AbiUnit[]): AbiUnit.Tuple => ({
  type: {
    name: '(T1,...,Tn)',
  },
  value: elems,
  toString: function (this) {
    let {type, value, length} = this;
    return `AbiUnit(type="${type.name}",value="${value}",length="${length}")`;
  },
  toAbi: function (this) {
    return `(${this.value.map(unit => unit.toAbi()).join(',')})`;
  },
  length: Uint(numberToHex(elems.length)),
});
let Bytes = (hex: string): AbiUnit.Bytes => {
  let bytes = decodeHex(hex.replace(/^0x/, ''));
  return {
    type: {
      name: 'bytes'
    },
    value: bytes,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${encodeHex(value)}")`;
    },
    toAbi: function (this) {
      return 'bytes';
    },
  };
};
let Bytes_B = <B extends number>(bits: B, hex: string): AbiUnit.Bytes_B<B> => {
  let bytes = decodeHex(hex.replace(/^0x/, ''));
  return {
    type: {
      name: 'bytes<b>'
    },
    value: bytes,
    toString: function (this) {
      let {type, value} = this;
      return `AbiType(type="${type}",value="${encodeHex(value)}")`;
    },
    toAbi: function (this) {
      return `bytes${this.bits}`;
    },
    bits,
  };
};
let String = (utf8: string): AbiUnit.String => {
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
    toAbi: function (this) {
      return 'string';
    },
  };
};
let Uint_B = <B extends Bits>(bits: B, hex: Hex): AbiUnit.Uint_B<B> => ({
  type: {
    name: 'uint<b>',
  },
  value: hex,
  toString: function (this) {
    let {type, value, bits} = this;
    return `AbiUnit(type="${type.name}",value="${value}",bits="${bits}")`;
  },
  toAbi: function (this) {
    return `uint${this.bits}`;
  },
  bits,
});
let Uint = (hex: Hex) => Uint_B(256, hex);
let Bool = (flag: boolean): AbiUnit.Bool => ({
  type: {
    name: 'bool'
  },
  value: flag ? '0x01' : '0x00',
  toString: function (this) {
    let {type, value} = this;
    return `AbiType(type="${type}",value="${Buffer.from(value).toString('utf8')}")`;
  },
  toAbi: function (this) {
    return 'bool';
  },
  bits: 8,
});
let DynamicArray = (...elems: AbiUnit[]): AbiUnit.DynamicArray => {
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
    toAbi: function (this) {
      return `${this.value[0].toAbi()}[]`;
    },
  };
};
let StaticArray = (...elems: AbiUnit[]): AbiUnit.StaticArray => {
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
    toAbi: function (this) {
      return `${this.value[0].toAbi()}[${this.length}]`;
    },
    length: AbiUnit.Uint(numberToHex(elems.length)),
  };
};
let Address = (hex: Hex): AbiUnit.Address => {
  let Address = Uint_B(160, hex) as AbiUnit.Address;
  Address.type = {
    name: 'address',
  };
  Address.toAbi = function (this) {
    return 'address';
  };
  return Address;
};
let isDynamic: (unit: AbiUnit) => boolean;
isDynamic = unit => {
  if (AbiUnit.isTuple(unit)) {
    let elems = unit.value;
    for (let i = 0, n = elems.length; i ^ n; i++) {
      if (isDynamic(elems[i]))
        return true;
    }
  }
  if (
    AbiUnit.isBytes(unit) ||
    AbiUnit.isDynamicArray(unit)
  ) {
    return true;
  }
  if (AbiUnit.isStaticArray(unit)) {
    if (unit.value.length == 0)
      return false;
    return isDynamic(unit.value[0]);
  }
  return false;
};
let isStatic: typeof isDynamic;
isStatic = unit => !isDynamic(unit);
let AbiUnit = {
  Tuple,
  isTuple: (unit: AbiUnit): unit is AbiUnit.Tuple => (
    AbiType.isTuple(unit.type) 
  ),
  Bytes,
  isBytes: (unit: AbiUnit): unit is AbiUnit.Bytes => (
    AbiType.isBytes(unit.type) 
  ),
  String,
  isString: (unit: AbiUnit): unit is AbiUnit.String => (
    AbiType.isString(unit.type) 
  ),
  DynamicArray,
  isDynamicArray: (unit: AbiUnit): unit is AbiUnit.DynamicArray => (
    AbiType.isDynamicArray(unit.type) 
  ),
  StaticArray,
  isStaticArray: (unit: AbiUnit): unit is AbiUnit.StaticArray => (
    AbiType.isStaticArray(unit.type) 
  ),
  Uint_B,
  isUint_B: (unit: AbiUnit): unit is AbiUnit.Uint_B => (
    AbiType.isUint_B(unit.type) 
  ),
  Uint,
  isUint: (unit: AbiUnit): unit is AbiUnit.Uint => (
    AbiType.isUint(unit.type) 
  ),
  isInt_B: (unit: AbiUnit): unit is AbiUnit.Int_B => (
    AbiType.isInt_B(unit.type) 
  ),
  isInt: (unit: AbiUnit): unit is AbiUnit.Int => (
    AbiType.isInt(unit.type) 
  ),
  Address,
  isAddress: (unit: AbiUnit): unit is AbiUnit.Address => (
    AbiType.isAddress(unit.type) 
  ),
  Bool,
  isBool: (unit: AbiUnit): unit is AbiUnit.Bool => (
    AbiType.isBool(unit.type) 
  ),
  Bytes_B,
  isBytes_B: (unit: AbiUnit): unit is AbiUnit.Bytes_B => (
    AbiType.isBytes_B(unit.type) 
  ),
};
let encode: (unit: AbiUnit) => Uint8Array;
encode = unit => {
  if (AbiUnit.isTuple(unit)) {
    let T = unit.value;
    let head: (T: AbiUnit[], i: number) => Uint8Array;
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
          return encode(AbiUnit.Uint(numberToHex(len)));
        })()
      );
    };
    let tail: (T: AbiUnit[], i: number) => Uint8Array;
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
  if (AbiUnit.isString(unit)) {
    return encode(AbiUnit.Bytes(encodeHex(unit.value)));
  }
  if (AbiUnit.isBytes(unit)) {
    let a = encode(Uint(numberToHex(unit.value.length)));
    let b = unit.value;
    let n = a.length + b.length;
    n = 32 - (n % 32);
    return new Uint8Array().concat(a).concat(b).concat(new Uint8Array(n).fill(0));
  }
  if (
    AbiUnit.isUint_B(unit) ||
    AbiUnit.isUint(unit) ||
    AbiUnit.isAddress(unit)
  ) {
    let a = decodeHex(unit.value);
    return a.lpad(32);
  }
  if (AbiUnit.isStaticArray(unit)) {
    return encode(AbiUnit.Tuple(...unit.value));
  }
  if (AbiUnit.isDynamicArray(unit)) {
    return new Uint8Array().concat(encode(AbiUnit.Uint(numberToHex(unit.value.length)))).concat(encode(AbiUnit.Tuple(...unit.value)));
  }
  if (AbiUnit.isBool(unit)) {
    return encode(AbiUnit.Uint_B(8, unit.value));
  }
  if (AbiUnit.isBytes_B(unit)) {
    return new Uint8Array().concat(unit.value).rpad(32);
  }
  throw new Error(`The abi type "${unit.type.name}" is not supported in this homemade encoder.`);
}

let bytes = (utf8: string): Uint8Array => (
  Buffer.from(utf8, 'utf8')
);

let bytes4: (data: Uint8Array) => Uint8Array;
bytes4 = data => data.subarray(0, 4);

let keccak256: (data: Uint8Array) => Uint8Array;
keccak256 = data => (
  /*console.log({
    data: Buffer.from(data).toString('utf8'),
    sha3: sha3_256(data),
  }),*/
  decodeHex(sha3_256(data))
);

let encodeFunctionSelector: (functionAbi: string) => Uint8Array;
encodeFunctionSelector = abi => (
  bytes4(keccak256(bytes(abi)))
);

let encodeFunctionSignature: (functionName: string, functionArgs: AbiUnit) => Uint8Array;
encodeFunctionSignature = (functionName, functionArgs) => {
  let abi = `${functionName}${functionArgs.toAbi()}`;
  return encodeFunctionSelector(abi).concat(encode(functionArgs));
};

let prettyPrintHex: (data: Uint8Array) => void;
prettyPrintHex = data => {
  let i = 0, n = data.length;
  let j = n % 32;
  console.log(encodeHex(data.subarray(0, j)));
  for (i = j; i < n; i += 32) {
    console.log(encodeHex(data.subarray(i, i + 32)));
  }
};

export {
  AbiUnit,
  bytes,
  bytes4,
  keccak256,
  encodeFunctionSignature,
  encode,
}

//f3();

function f0() {
  prettyPrintHex(
    decodeHex('0xabcdef12').concat(
      encode(
        AbiUnit.Tuple(
          AbiUnit.Bytes('0xab4412'),
          AbiUnit.Bytes('22'),
        )
      )
    )
  );
}

function f1() {
  let utf8FunctionSignature = 'sam(bytes,bool,uint256[])';
  let args = ['dave', true, [1, 2, 3]];
  prettyPrintHex(
    decodeHex('0xa5643bf2').concat(
      encode(
        AbiUnit.Tuple(
          AbiUnit.Bytes(encodeHex(Buffer.from('dave', 'utf8'))),
          AbiUnit.Bool(true),
          AbiUnit.DynamicArray(
            ...[1, 2, 3].map(_ => AbiUnit.Uint(numberToHex(_)))
          )
        )
      )
    )
  );
}

function f2() {
  let utf8FunctionSignature = 'f(uint256,uint32[],bytes10,bytes)';
  let args = ['0x123', ['0x456', '0x789'], '1234567890', 'Hello, world!'];
  
  prettyPrintHex(
    encodeFunctionSignature(
      'f',
      AbiUnit.Tuple(
        AbiUnit.Uint('0x123'),
        AbiUnit.DynamicArray(
          ...['0x456', '0x789'].map(_ => AbiUnit.Uint_B(32, _))
        ),
        AbiUnit.Bytes_B(10, encodeHex(Buffer.from('1234567890', 'utf8'))),
        AbiUnit.Bytes(encodeHex(Buffer.from('Hello, world!'))),
      )
    )
  );
}

function f3() {
  let utf8FunctionSignature = 'whitelist(address)';
  let args = ['0xee213B1410Ed9C3ef2bfBE413024D5Da3D85345f'];
  
  prettyPrintHex(
    encodeFunctionSignature(
      'whitelist',
      AbiUnit.Tuple(
        AbiUnit.Address('0xee213B1410Ed9C3ef2bfBE413024D5Da3D85345f'),
      )
    )
  );
}