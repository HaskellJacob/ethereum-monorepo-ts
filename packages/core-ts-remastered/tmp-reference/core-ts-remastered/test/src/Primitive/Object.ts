import * as P from 'lib/Primitive'

const Symbol0 = Symbol('Symbol0');
const Symbol1 = Symbol('Symbol1');
let a = {
  [Symbol0]: 12,
  key0: 'a',
  [Symbol1]: {
    key1: 'b'
  },
};
let b = P.Object.deepMerge({}, a);
a[Symbol1].key1 = 'c';
console.log({a, b});