import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface ArrayInternalKeys {
  readonly Array: unique symbol;
  readonly array: unique symbol;
}
const ArrayInternalKeys = {
  Array: Symbol(),
  array: Symbol(),
} as ArrayInternalKeys;
let _ = ArrayInternalKeys;
type _ = typeof _;

declare namespace Array {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Array extends Array.Kind, T0> = KindToHKT<T0>[Array];

  interface Template<
    Array extends Array.Kind,
    T0
  > extends
  Array.Template.Super<Array, T0>,
  Array.Template.Mixin<Array, T0> {}

  namespace Template {
    interface Mixin<
      Array extends Array.Kind,
      T0
    > {
      [_.Array]: true;
      [_.array]: T0[];
      Array: (
        CallMethod<
          <TKey extends keyof Mixin<Array, T0>>(key: TKey) => Mixin<Array, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Array, T0>[(typeof _)[TInternalKey]]
        > & 
        {static: HKT.Static<Array, T0>}
      );
      constructor: $.Class<HKT<Array, T0>, T.Any[]>;
      length: T.Int;
      [index: T.Int]: T0;
      readonly array: T0[];
      middleware: (thisArg: HKT<Array, T0>) => HKT<Array, T0>;
      newArray: <T1>(array?: T1[]) => HKT<Array, T1>; 
      /** overridden */
      new: <T1>(array?: T1[]) => HKT<Array, T1>; 
      reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
      reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
      map: <T1>(fMap: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T1) => HKT<Array, T1>;
      push: (...values: T0[]) => [count: T.Int][0];
      forEach: (callback: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => void) => void;
      some: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => T.Bool;
      every: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => T.Bool;
      findIndex: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => [index: T.Int][0];
      find: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => T0 | undefined;
      slice: (indexBegin?: T.Int, indexEnd?: T.Int) => [newArray: HKT<Array, T0>][0];
      shiftN: (offset: T.Int) => [valuesRemoved: HKT<Array, T0>][0];
      splice: (indexBegin: T.Int, removeCount: T.Int, ...values: T0[]) => [valuesRemoved: HKT<Array, T0>][0];
      join: (separator?: T.String) => T.String;
      equal: (another: HKT<Array, T0>, valueWiseEqual?: (value0: T0, value1: T0) => T.Bool) => T.Bool;
      reverse: () => HKT<Array, T0>;
      toString: () => T.String;
      deleteAt: (index: T.Int) => void;
      concat: (rear: HKT<Array, T0>) => [thisArg: HKT<Array, T0>][0];
    }

    interface Super<
      Array extends Array.Kind,
      T0
    > {
      ctorArgs: () => [array: T0[]];
    }
  }

  namespace HKT {
    interface Static<
      Array extends Array.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<Array, T0>;
      ES6: HKT.Static<Array, T0> & {
        new <T0>(array?: T0[]): HKT<Array, T0>;
        <T0>(array?: T0[]): void;
      };
      clone: () => (
        $.Class<HKT<Array, T0>, [array?: T0[]]> &
        HKT.Static<Array, T0>
      );
      is: (target: T.Any) => target is HKT<Array, T.Any>;
      hof: Array.HigherOrderFunctions;
    }
    interface Constructor<
      Array extends Array.Kind
    > extends HKT.Static<Array> {
      <T0>(): 
      $.Class<HKT<Array, T0>, [array?: T0[]]> &
      HKT.Static<Array, T0>;
    }
  }
  interface HigherOrderFunctions {
    map: <T0>(f: (_: T0) => T0) => $.Class.Transformer<$.Class<HKT<Array.Kind, T0>>>;
  }
  interface Static extends HKT.Static<'Array'> {}
  interface Constructor extends HKT.Constructor<'Array'> {}
  interface Class extends Constructor {
    Super: (
      <Array extends Array.Kind, T0>() => 
      $.Class<Array.Template.Super<Array, T0>, [array?: T0[]]>
    );
  }
}

let ArrayMixin = (
  <Array extends Array.Kind, T0>() =>
  new $.Mixin<Array.Template.Mixin<Array, T0>, Array.Template.Super<Array, T0>>(
    new $.Class(function (this) {
      this[_.Array] = true;
      this[_.array] = this.ctorArgs()[0];

      let instance = this as typeof this & HKT<Array, T0>;
      Object.defineProperty(instance, 'length', {
        get: function (this: HKT<'Array', T0>) {
          return this.Array('_')('array').length;
        },
        set: function (this: HKT<'Array', T0>, length: number) {
          if (length < 0) {
            length = 0;
          }
          return this.Array('_')('array').length = length;
        },
      });
      Object.defineProperty(instance, 'array', {
        get: function (this: HKT<'Array', T0>) {
          return this.Array('_')('array');
        },
      });
      instance = instance.middleware(instance) as typeof instance;
      instance = new Proxy(instance, {
        get: (target, prop) => {
          let index: number;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            return target.Array('_')('array')[index];
          }
          return target[prop];
        },
        set: (target, prop, value) => {
          let index: number;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            target.Array('_')('array')[index] = value;
            return true;
          }
          target[prop] = value;
          return true;
        }
      });
      return instance;
    }),
    Array => {
      Array.prototype.Array = callMethod(Array, _) as typeof Array['prototype']['Array'];

      let Static = Array.prototype.Array.static;
      Static = Array.prototype.Array.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Array, T.Any> => 
        target !== undefined && target !== null && target[_.Array] === true
      );
      Static.hof = {
        map: (
          <T0>(f: (_: T0) => T0) => 
          <TClass extends $.Class<HKT<Array.Kind, T0>>>(Array: TClass):
          TClass =>
          $.Class.override(Array.clone() as $.Class<HKT<'Array', T0>>, 'middleware')
          (middleware => thisArg => middleware(thisArg).map(f)) as typeof Array
        )
      };

      Array.prototype.middleware = thisArg => thisArg;
      Array.prototype.new = function<T1>(this: HKT<'Array', T0>, array: T1[] = []) {
        return newArray(this, array) as HKT<Array, T1>;
      };
      Array.prototype.newArray = function<T1>(this: HKT<'Array', T0>, array: T1[] = []) {
        /* middleware is invoked in Array's constructor so reset middleware to the default one to prevent recursion upon creation
         return this.new(array) as HKT<Array, T1>;
         */
        let middleware = this.constructor.prototype.middleware;
        this.constructor.prototype.middleware = Array.prototype.middleware as typeof middleware;
        let other = this.new(array) as HKT<Array, T1>;
        this.constructor.prototype.middleware = middleware;
        return other;
      };
      Array.prototype.reduceL = function (this: HKT<'Array', T0>, acc, fReduce) {
        let array = this.Array('_')('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          acc = fReduce(acc, array[i], i, this as HKT<Array, T0>);
        }
        return acc;
      };
      Array.prototype.reduceR = function (this: HKT<'Array', T0>, acc, fReduce) {
        let array = this.Array('_')('array');
        for (let i = array.length - 1; !(i < 0); i--) {
          acc = fReduce(acc, array[i], i, this as HKT<Array, T0>);
        }
        return acc;
      };
      
      Array.prototype.map = function (this: HKT<'Array', T0>, fMap) {
        type T1 = T.Function.Ret<typeof fMap>;
        return 0 ||
        this.reduceL(this.newArray<T1>(), (acc, value, index, thisArg) => {
          acc.push(fMap(value, index, thisArg as HKT<Array, T0>));
          return acc;
        }) as HKT<Array, T1>;
      };
      Array.prototype.forEach = function (this: HKT<'Array', T0>, callback) {
        this.reduceL(undefined, (_, value, index, thisArg) => {
          callback(value, index, thisArg as HKT<Array, T0>);
          return _;
        });
      };
      Array.prototype.some = function (this: HKT<'Array', T0>, predicate) {
        let array = this.Array('_')('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          if (predicate(array[i], i, this as HKT<Array, T0>)) {
            return true;
          }
        }
        return false;
      };
      Array.prototype.every = function (this: HKT<'Array', T0>, predicate) {
        let array = this.Array('_')('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          if (!predicate(array[i], i, this as HKT<Array, T0>)) {
            return false;
          }
        }
        return true;
      };
      Array.prototype.push = function (this: HKT<'Array', T0>, ...values) {
        let array = this.Array('_')('array');
        let prevLen = array.length;
        this.newArray(values).forEach(value => {
          array.push(value);
        });
        return array.length - prevLen;
      };
      Array.prototype.findIndex = function (this: HKT<'Array', T0>, predicate) {
        let thisArg = this;
        let array = this.Array('_')('array');
        let findIndex: (i?: T.Int) => T.Int;
        findIndex = $.Y.trampoline(
          $.Y.Gen_tailrec((findIndex, [i = 0]) => {
            let value = array[i];
            return !(i ^ array.length) ? i : predicate(value, i, thisArg as HKT<Array, T0>) ? i : findIndex(i + 1);
          })
        );
        let i = findIndex();
        return i ^ array.length ? i : -1;
      };
      Array.prototype.find = function (this: HKT<'Array', T0>, predicate) {
        let i = this.findIndex((value, index, thisArg) => predicate(value, index, thisArg as HKT<Array, T0>));
        let array = this.Array('_')('array');
        return i == -1 || !(i < array.length) ? undefined : array[i];
      };
      Array.prototype.slice = function (this: HKT<'Array', T0>, indexBegin = 0, indexEnd = this.Array('_')('array').length) {
        let array = this.Array('_')('array');
        while ((indexBegin >> 31) & 1) {
          indexBegin += array.length;
        }
        while ((indexEnd >> 31) & 1) {
          indexEnd += array.length;
        }
        if (indexEnd < indexBegin) {
          throw new Error(`The range is invalid for indexBegin=${indexBegin} and indexEnd=${indexEnd}.`);
        }
        let slice: (index?: T.Int, acc?: typeof this) => typeof this;
        slice = $.Y.trampoline(
          $.Y.Gen_tailrec((slice, [index = indexBegin, acc = this.newArray() as typeof this]) => (
            index ^ indexEnd ? 
            slice(index + 1, (acc.push(array[index]), acc)) : 
            acc
          ))
        );
        return 0 ||
        slice() as HKT<Array, T0>;
      };
      Array.prototype.shiftN = function (this: HKT<'Array', T0>, offset) {
        let array = this.Array('_')('array');
        let n = 0;
        if (0 < offset) {
          n = min(array.length, offset);
        } else if (offset < 0) {
          n = min(array.length, -offset);
        }
        let shiftedArray: T0[] = [];// test
        if (0 < offset) {
          shiftedArray = this.newArray(array).slice(0, n).Array('_')('array');
          for (let i = n, iEnd = array.length; i < iEnd; i++) {
            array[i - n] = array[i];
          }
        } else if (offset < 0) {
          shiftedArray = this.newArray(array).slice(-n).Array('_')('array');
          /*for (let i = array.length - 1 - n; !(i < n); i--) {
            array[i + n] = array[i];
          }*/
        }
        array.length -= n;
        return 0 ||
        this.newArray(shiftedArray) as HKT<Array, T0>;
      };
      Array.prototype.splice = function (this: HKT<'Array', T0>, indexBegin, removeCount, ...values) {
        let thisArg = this;
        let array = this.Array('_')('array');
        while ((indexBegin >> 31) & 1) {
          indexBegin += array.length;
        }
        if (indexBegin > array.length) {
          indexBegin = array.length;
        }
        if (removeCount < 0) {
          throw new Error(`Arguments are invalid for removeCount=${removeCount}.`);
        }
        let valuesRemoved = this.newArray<T0>();
        for (let i = indexBegin, n = array.length; i < n; i++) {
          let iOffset = i - indexBegin;
          if (iOffset < values.length) {
            if (iOffset < removeCount) {
              valuesRemoved.Array('_')('array')[iOffset] = array[i];
              array[i] = values[iOffset];
            } else {
              let offset = values.length - iOffset;
              for (let j = n; (j--) ^ i;) {
                array[j + offset] = array[j];
              }
              for (let j = 0; j ^ offset; j++) {
                array[i + j] = values[iOffset + j];
              }
              break;
            }
          } else {
            if (iOffset < removeCount) {
              let offset = removeCount - iOffset;
              for (let j = 0; j < offset; j++) {
                if (i + j < n) {
                  valuesRemoved.Array('_')('array')[iOffset + j] = array[i + j];
                }
              }
              for (let j = i + offset; j < n; j++) {
                array[j - offset] = array[j];
              }

              if (array.length - offset < indexBegin) {
                array.length = indexBegin;
              } else {
                array.length -= offset;
              }
            }
            break;
          }
        }
        // insert remaining values
        for (let i = array.length, n = indexBegin + values.length; i < n; i++) {
          //array[i] = values[values.length - n + i];
          array[i] = values[i - indexBegin];
        }
        return 0 ||
        valuesRemoved as HKT<Array, T0>;
      };
      Array.prototype.join = function (this: HKT<'Array', T0>, separator = '') {
        return this.reduceL('', (acc, value, i) => i ? `${acc}${separator}${value}` : `${value}`);
      };
      Array.prototype.equal = function (this: HKT<'Array', T0>, other, valueWiseEqual = (value0, value1) => value0 === value1) {
        let thisArray = this.Array('_')('array');
        let otherArray = (other as HKT<'Array', T0>).Array('_')('array');
        if (thisArray.length == otherArray.length) {
          for (let i = 0, n = thisArray.length; i ^ n; i++) {
            if (!valueWiseEqual(thisArray[i], otherArray[i])) {
              return false;
            }
          }
          return true;
        }
        return false;
      };
      Array.prototype.reverse = function (this: HKT<'Array', T0>) {
        let array = this.Array('_')('array');
        for (let i = 0, iEnd = array.length >> 1, n = array.length - 1; i ^ iEnd; i++) {
          let tmp = array[i];
          array[i] = array[n - i];
          array[n - i] = tmp;
        }
        return this as HKT<Array, T0>;
      };
      Array.prototype.toString = function (this: HKT<'Array', T0>) {
        return this.Array('_')('array').toString();
      };
      Array.prototype.deleteAt = function (this: HKT<'Array', T0>, index) {
        delete this[_.array][index];
      };
      Array.prototype.concat = function (this: HKT<'Array', T0>, rear) {
        (rear as HKT<'Array', T0>).forEach(value => {this.push(value)});
        return this as HKT<Array, T0>;
      };

      return Array;
    }
  )
);

let Array = (function (): Array.Class {
  let Array: Array.Class;
  Array = (
    <T0>() => {
      let Array:
        $.Class<HKT<'Array', T0>, [array?: T0[]]> &
        HKT.Static<'Array'> & 
        {hof: Array.HigherOrderFunctions};
      Array = (function (): $.Class<HKT<'Array', T0>, [array?: T0[]]> {
        return 0 ||
        $.applyL(ArraySuper<'Array', T0>())
        ($.applyR(_ => ArrayMixin<'Array', T0>()(_)))
        (_ => _);
      })() as typeof Array;
      let cloneArray = () => ArrayThunk<T0>();
      cloneArray = () => {
        let NextArray = ArrayThunk<T0>();
        let callMethod = NextArray.prototype.Array;
        $.Class.clone(Array, NextArray);
        NextArray.prototype.Array = callMethod;
        return NextArray;
      };

      Array.static = Array.prototype.Array.static;
      Array.static.static = Array.static;

      Array.static.ES6 = Array as typeof Array['ES6'];
      Array.static.clone = cloneArray;

      $.initializeProperties(Array.static, Array);
      return Array;
    }
  ) as Array.Constructor as Array.Class;
  let ArrayThunk = Array;
  Array.Super = (
    <Array extends Array.Kind, T0>():
    $.Class<Array.Template.Super<Array, T0>, [array?: T0[]]> =>
    $.applyL
    (new $.Class<Array.Template.Super<Array, T0>, [array?: T0[]]>(
      function (this, array = []) {
        this.ctorArgs = () => [array];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let ArraySuper = Array.Super;
  
  let Static = Array().static;
  $.initializeProperties(Static, Array);
  
  return Array;
})();

interface Array<T0 = T.Any> {}
interface Array<T0>
extends
Array.Template<'Array', T0> {}

export {Array, ArrayMixin}
export default Array;

import HKT = Array.HKT;
let newArray = (
  <T0>(thisArg: HKT<'Array', T.Any>, array?: T0[]): 
  HKT<'Array', T0> => 
  new (thisArg.constructor/* || Array<T0>()*/)(array)
);

declare module 'lib/data-structure/Array/impl' {
  namespace Array  {
    interface KindToHKT<T0> {
      'Array T0': Array<T0>;
      'Array': Array<T0>;
      _: ''
    }
  }
}