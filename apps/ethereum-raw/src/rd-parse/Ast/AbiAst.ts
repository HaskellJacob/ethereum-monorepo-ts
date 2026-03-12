import {Y} from '@packages/rd-parse/Y'
import {
  T,
  $,
} from '@packages/core'

interface Abi {
  type: T.String;
  children?: Abi[];
  toString: (this: this) => T.String;
}
namespace Abi {
  export let _ = undefined;
}
declare namespace Abi {
  export {
    Abi,
    Union,
    Address,
    Bytes,
    Bytes_B,
    String,
    Tuple,
    DynamicArray,
    StaticArray,
    Uint_B,
    Bool,
  }
}
type Union = Address | Bytes;
interface Address extends Abi {
  type: 'address';
}
interface Bytes extends Abi {
  type: 'bytes';
}
interface Bytes_B extends Abi {
  type: 'bytes<b>';
  bits: T.Int;
}
interface String extends Abi {
  type: 'string';
}
interface Tuple extends Abi {
  type: '(T1,...,Tn)';
  children: Abi[];
}
interface DynamicArray extends Abi {
  type: 'T[]';
  children: Abi[];
}
interface StaticArray extends Abi {
  type: 'T[n]';
  children: Abi[];
}
interface Uint_B extends Abi {
  type: 'uint<b>';
  bits: T.Int;
}
interface Bool extends Abi {
  type: 'bool';
}

let Address: Address = {
  type: 'address',
  toString: function (this) {
    return this.type;
  },
};
let Bytes: Bytes = {
  type: 'bytes',
  toString: function (this) {
    return this.type;
  },
};
let Bytes_B = (bits: T.Int): Bytes_B => ({
  type: 'bytes<b>',
  bits,
  toString: function (this) {
    return this.type.replace('<b>', `${this.bits}`);
  },
});
let String: String = {
  type: 'string',
  toString: function (this) {
    return this.type;
  },
};
let Tuple = (...children: Abi[]): Tuple => ({
  type: '(T1,...,Tn)',
  children,
  toString: function (this) {
    return `(${children.map(_ => _.toString()).join(',')})`;
  },
});
let DynamicArray = (...children: Abi[]): DynamicArray => ({
  type: 'T[]',
  children,
  toString: function (this) {
    return `(${children.map(_ => _.toString()).join(',')})`;
  },
});
let StaticArray = (...children: Abi[]): StaticArray => ({
  type: 'T[n]',
  children,
  toString: function (this) {
    return `(${children.map(_ => _.toString()).join(',')})`;
  },
});
let Uint_B = (bits: T.Int): Uint_B => ({
  type: 'uint<b>',
  bits,
  toString: function (this) {
    return this.type.replace('<b>', `${this.bits}`);
  },
});
let Bool: Bool = {
  type: 'bool',
  toString: function (this) {
    return this.type;
  },
};

Abi.Address = Address;
Abi.Bytes = Bytes;
Abi.Bytes_B = Bytes_B;
Abi.String = String;
Abi.Tuple = Tuple;
Abi.DynamicArray = DynamicArray;
Abi.StaticArray = StaticArray;
Abi.Uint_B = Uint_B;
Abi.Bool = Bool;

export {Abi}