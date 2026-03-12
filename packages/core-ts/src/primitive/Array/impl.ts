import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {$Class} from 'lib/class'
import {$Fn} from 'lib/function'
import {$Mixin} from 'lib/mixin'
import {
  $placeholder,
  $applyL,
  $applyR,
  $call,
  $cast,
  $upcast,
} from 'lib/common'
import {$trampoline} from 'lib/trampoline'
import {$Fluent_1, $Fluent_1_Mixin} from 'lib/primitive/Fluent/impl'
import {StrictWeakOrdering} from 'lib/ordering'

let min = StrictWeakOrdering.min<T.Int>(StrictWeakOrdering.less);

interface $ArraySymbols {
  readonly Array: unique symbol;
  readonly T0: unique symbol;
  readonly array: unique symbol;
}
const $ArraySymbols = {
  Array: Symbol('Array T0'),
  T0: Symbol('T0'),
} as $ArraySymbols;
let _ = $ArraySymbols;

declare module 'lib/primitive/Array/impl' {
  namespace $Array {
    interface KindToHKT<T0> {
      'Array': $Array<T0>;
      'Array T0': $Array<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'Array': $Array<T0>;
      'Array T0': $Array<T0>;
    }
  }
}
declare namespace $Array {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Array extends $Array.Kind, T0> = KindToHKT<T0>[Array];

  interface Template<
    Array extends $Array.Kind,
    T0
  > {
    [_.Array]: true;
    [_.T0]: T0;
    [_.array]: T0[];
    $Array: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<Array, T0>[(typeof _)[TPrivateKey]];
    reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: number, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
    reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: number, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
    map: <T1>(fMap: (value: T0, index: number, thisArg: HKT<Array, T0>) => T1) => HKT<Array, T1>;
    push: (...values: T0[]) => [count: T.Int][0];
    forEach: (callback: (value: T0, index: number, thisArg: HKT<Array, T0>) => void) => void;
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
  }

  namespace Super {
    interface Template<
      Array extends $Array.Kind, 
      T0
    > {
      array: () => T0[];
      new$Array: <T1>(array?: T1[]) => HKT<Array, T1>; 
    }
  }

  namespace Sub {
    interface Template<
      Array extends $Array.Kind, 
      T0
    >
    extends
    $Array.Super.Template<Array, T0>,
    $Array.Template<Array, T0> {
    }
  }
}
let $Array = (function () {
  let $Array = (
    <T0>(): $Class<$Array<T0>, [array?: T0[]]> =>
    $applyL($ArraySuper<'Array', T0>())
    ($applyR(_ => $Fluent_1_Mixin<'Array', T0>()(_)))
    ($applyR(_ => $ArrayMixin<'Array', T0>()(_)))
    (_ => _)
  );
  let $ArraySuper = (
    <Array extends $Array.Kind, T0>(): $Class<$Array.Super.Template<Array, T0>, [array?: T0[]]> =>
    $applyL(new $Class<$Array.Super.Template<Array, T0>, [array?: T0[]]>(
      function (this, array = []) {
        this[_.array] = array;
      }
    ))
    ($applyR($ArraySuper => {
      $ArraySuper.prototype.array = function (this: $Array.HKT<Array, T0>) {
        return this[_.array];
      };
      $ArraySuper.prototype.new$Array = function (array = []) {
        type T1 = (typeof array)[T.Int];
        return new ($Array<T1>())(array) as $Array.HKT<Array, T1>;
      };
      return $ArraySuper;
    }))
    (_ => _)
  );
  return TP.Object.assign($Array, {
    Super: $ArraySuper,
  });
})();
interface $Array<T0>
extends
$Fluent_1.Sub.Template<'Array', T0>,
$Array.Sub.Template<'Array', T0> {
}
let $ArrayMixin = (
  <Array extends $Array.Kind, T0>() =>
  new $Mixin<$Array.Template<Array, T0>, $Array.Super.Template<Array, T0>>(
    new $Class(function (this) {
      this[_.Array] = true;
      this[_.array] = this.array();
      this.array = function (this: HKT<Array, T0>) {
        return this[_.array];
      }
    }),
    $Array => {
      $Array.prototype.$Array = function (this: HKT<Array, T0>, key) {
        return this[_[key]];
      };
      $Array.prototype.reduceL = function (this: $Array<T0>, acc, fReduce) {
        let array = this.$Array('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          acc = fReduce(acc, array[i], i, this as $Array.HKT<Array, T0>);
        }
        return acc;
      };
      $Array.prototype.reduceR = function (this: $Array<T0>, acc, fReduce) {
        let array = this.$Array('array');
        for (let i = array.length - 1; !(i < 0); i--) {
          acc = fReduce(acc, array[i], i, this as $Array.HKT<Array, T0>);
        }
        return acc;
      };
      $Array.prototype.map = function (this: $Array<T0>, fMap) {
        type T1 = T.Fn.Ret<typeof fMap>;
        return (
          this.reduceL(this.new$Array<T1>(), (acc, value, index, thisArg) => {
            acc.push(fMap(value, index, thisArg as $Array.HKT<Array, T0>));
            return acc;
          }) as $Array.HKT<Array, T1>
        );
      };
      $Array.prototype.forEach = function (this: $Array<T0>, callback) {
        this.reduceL(undefined, (_, value, index, thisArg) => {
          callback(value, index, thisArg as $Array.HKT<Array, T0>);
          return _;
        });
      };
      $Array.prototype.some = function (this: $Array<T0>, predicate) {
        let array = this.$Array('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          if (predicate(array[i], i, this as HKT<Array, T0>)) {
            return true;
          }
        }
        return false;
      };
      $Array.prototype.every = function (this: $Array<T0>, predicate) {
        let array = this.$Array('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          if (!predicate(array[i], i, this as HKT<Array, T0>)) {
            return false;
          }
        }
        return true;
      };
      $Array.prototype.push = function (this: $Array<T0>, ...values) {
        let array = this.$Array('array');
        let prevLen = array.length;
        this.new$Array(values).forEach(value => {
          array.push(value);
        });
        return array.length - prevLen;
      };
      $Array.prototype.findIndex = function (this: $Array<T0>, predicate) {
        let thisArg = this;
        let array = this.$Array('array');
        let findIndex = $trampoline<[i?: T.Int], T.Int>(
          (findIndex, i = 0) => {
            let value = array[i];
            return !(i ^ array.length) ? i : predicate(value, i, thisArg as $Array.HKT<Array, T0>) ? i : findIndex(i + 1);
          }
        );
        let i = findIndex();
        return i ^ array.length ? i : -1;
      };
      $Array.prototype.find = function (this: $Array<T0>, predicate) {
        let i = this.findIndex((value, index, thisArg) => predicate(value, index, thisArg as $Array.HKT<Array, T0>));
        let array = this.$Array('array');
        return i == -1 || !(i < array.length) ? undefined : array[i];
      };
      $Array.prototype.slice = function (this: $Array<T0>, indexBegin = 0, indexEnd = this.$Array('array').length) {
        let array = this.$Array('array');
        while ((indexBegin >> 31) & 1) {
          indexBegin += array.length;
        }
        while ((indexEnd >> 31) & 1) {
          indexEnd += array.length;
        }
        if (indexEnd < indexBegin) {
          throw new Error(`The range is invalid for indexBegin=${indexBegin} and indexEnd=${indexEnd}.`);
        }
        let thisArg = this;
        let slice = $trampoline<[index?: T.Int, acc?: typeof this], typeof this>(
          (slice, index = indexBegin, acc = this.new$Array()) => (
            index ^ indexEnd ? 
            slice(index + 1, acc.fluent(acc.push)(array[index])) : 
            acc
          )
        );
        return slice() as $Array.HKT<Array, T0>;
      };
      $Array.prototype.shiftN = function (this: $Array<T0>, offset) {
        let array = this.$Array('array');
        let n = 0;
        if (0 < offset) {
          n = min(array.length, offset);
        } else if (offset < 0) {
          n = min(array.length, -offset);
        }
        let shiftedArray: T0[] = [];// test
        if (0 < offset) {
          shiftedArray = this.new$Array(array).slice(0, n).array();
          for (let i = n, iEnd = array.length; i < iEnd; i++) {
            array[i - n] = array[i];
          }
        } else if (offset < 0) {
          shiftedArray = this.new$Array(array).slice(-n).array();
          /*for (let i = array.length - 1 - n; !(i < n); i--) {
            array[i + n] = array[i];
          }*/
        }
        array.length -= n;
        return this.new$Array(shiftedArray) as $Array.HKT<Array, T0>;
      };
      $Array.prototype.splice = function (this: $Array<T0>, indexBegin, removeCount, ...values) {
        let thisArg = this;
        let array = this.$Array('array');
        while ((indexBegin >> 31) & 1) {
          indexBegin += array.length;
        }
        if (indexBegin > array.length) {
          indexBegin = array.length;
        }
        if (removeCount < 0) {
          throw new Error(`Arguments are invalid for removeCount=${removeCount}.`);
        }
        let valuesRemoved = this.new$Array<T0>();
        for (let i = indexBegin, n = array.length; i < n; i++) {
          let iOffset = i - indexBegin;
          if (iOffset < values.length) {
            if (iOffset < removeCount) {
              valuesRemoved.$Array('array')[iOffset] = array[i];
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
                  valuesRemoved.$Array('array')[iOffset + j] = array[i + j];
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
        return valuesRemoved as $Array.HKT<Array, T0>;
      };
      $Array.prototype.join = function (this: $Array<T0>, separator = '') {
        return this.reduceL('', (acc, value, i) => i ? `${acc}${separator}${value}` : `${value}`);
      };
      $Array.prototype.equal = function (this: $Array<T0>, other, valueWiseEqual = (value0, value1) => value0 === value1) {
        let thisArray = this.$Array('array');
        let otherArray = other.$Array('array');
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
      $Array.prototype.reverse = function (this: $Array<T0>) {
        let array = this.$Array('array');
        for (let i = 0, iEnd = array.length >> 1, n = array.length - 1; i ^ iEnd; i++) {
          let tmp = array[i];
          array[i] = array[n - i];
          array[n - i] = tmp;
        }
        return this as $Array.HKT<Array, T0>;
      };
      $Array.prototype.toString = function (this: $Array<T0>) {
        return this.$Array('array').toString();
      };
      $Array.prototype.deleteAt = function (this: $Array<T0>, index) {
        delete this.array()[index];
      };
      return $Array;
    }
  )
);
import HKT = $Array.HKT;

export {$Array, $ArrayMixin, $ArraySymbols}
// example
declare module 'lib/primitive/Array/impl' {
  namespace $Array {
    interface KindToHKT<T0> {
      'SubArray': SubArray<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'SubArray': SubArray<T0>;
    }
  }
}
declare namespace SubArray {
  interface Template<Array extends $Array.Kind, T0> {
    a: 1;
  }

  namespace Super {
    interface Template<Array extends $Array.Kind, T0>
    extends
    $Array.Sub.Template<Array, T0> {}
  }

  namespace Sub {
    interface Template<Array extends $Array.Kind, T0>
    extends
    SubArray.Super.Template<Array, T0>,
    SubArray.Template<Array, T0> {
    }
  }
}
interface SubArray<T0> 
extends
$Fluent_1.Sub.Template<'SubArray', T0>, 
SubArray.Sub.Template<'SubArray', T0> {}