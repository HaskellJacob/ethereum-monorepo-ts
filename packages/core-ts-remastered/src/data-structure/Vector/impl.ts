import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface VectorInternalKeys {
  readonly Vector: unique symbol;
  readonly array: unique symbol;
}
const VectorInternalKeys = {
  Vector: Symbol(),
  array: Symbol(),
} as VectorInternalKeys;
let _ = VectorInternalKeys;
type _ = typeof _;

declare namespace Vector {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Vector extends Vector.Kind, T0> = KindToHKT<T0>[Vector];

  interface Template<
    Vector extends Vector.Kind,
    T0
  > extends
  Vector.Template.Super<Vector, T0>,
  Vector.Template.Mixin<Vector, T0> {}

  namespace Template {
    interface Mixin<
      Vector extends Vector.Kind,
      T0
    > {
      [_.Vector]: true;
      [_.array]: T0[];
      Vector: (
        CallMethod<
          <TKey extends keyof Mixin<Vector, T0>>(key: TKey) => Mixin<Vector, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Vector, T0>[(typeof _)[TInternalKey]]
        > & {
          static: HKT.Static<Vector, T0>;
        }
      );
      constructor: $.Class<HKT<Vector, T0>, T.Any[]>;
      length: T.Int;
      [index: T.Int]: T0;
      readonly array: T0[];
      middleware: (thisArg: HKT<Vector, T0>) => HKT<Vector, T0>;
      newVector: <T1>(array?: T1[]) => HKT<Vector, T1>; 
      /** overridden */
      new: <T1>(array?: T1[]) => HKT<Vector, T1>; 
      reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => TAcc) => TAcc;
      reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => TAcc) => TAcc;
      map: <T1>(fMap: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T1) => HKT<Vector, T1>;
      push: (...values: T0[]) => [count: T.Int][0];
      forEach: (callback: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => void) => void;
      some: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => T.Bool;
      every: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => T.Bool;
      findIndex: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => [index: T.Int][0];
      find: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => T0 | undefined;
      slice: (indexBegin?: T.Int, indexEnd?: T.Int) => [newVector: HKT<Vector, T0>][0];
      shiftN: (offset: T.Int) => [valuesRemoved: HKT<Vector, T0>][0];
      splice: (indexBegin: T.Int, removeCount: T.Int, ...values: T0[]) => [valuesRemoved: HKT<Vector, T0>][0];
      join: (separator?: T.String) => T.String;
      equal: (another: HKT<Vector, T0>, valueWiseEqual?: (value0: T0, value1: T0) => T.Bool) => T.Bool;
      reverse: () => HKT<Vector, T0>;
      toString: () => T.String;
      deleteAt: (index: T.Int) => void;
      concat: (rear: HKT<Vector, T0>) => [thisArg: HKT<Vector, T0>][0];
    }

    interface Super<
      Vector extends Vector.Kind,
      T0
    > {
      ctorArgs: () => [array: T0[]];
    }
  }

  namespace HKT {
    interface Static<
      Vector extends Vector.Kind,
      T0 = T.Any
    > {
      static: Static<Vector, T0>;
      ES6: Static<Vector, T0> & {
        new <T0>(array?: T0[]): HKT<Vector, T0>;
        (): void;
      } & $.Class<HKT<Vector.Kind, T.Any>>;
      clone: () => Static<Vector, T0>['ES6'];
      is: (target: T.Any) => target is HKT<Vector, T.Any>;
      hof: Vector.HigherOrderFunctions;
    }
    interface Constructor<
      Vector extends Vector.Kind
    > extends HKT.Static<Vector> {
      <T0>(): 
      $.Class<HKT<Vector, T0>, [array?: T0[]]> &
      HKT.Static<Vector, T0>;
    }
  }
  interface HigherOrderFunctions {
    map: <T0>(f: (_: T0) => T0) => $.Class.Transformer<$.Class<HKT<Vector.Kind, T0>>>;
  }
  interface Static extends HKT.Static<'Vector'> {}
  interface Constructor extends HKT.Constructor<'Vector'> {}
  interface Class extends Constructor {
    Super: (
      <Vector extends Vector.Kind, T0>() => 
      $.Class<Vector.Template.Super<Vector, T0>, [array?: T0[]]>
    );
  }
}

let VectorMixin = (
  <Vector extends Vector.Kind, T0>() =>
  new $.Mixin<Vector.Template.Mixin<Vector, T0>, Vector.Template.Super<Vector, T0>>(
    new $.Class(function (this) {
      this[_.Vector] = true;
      this[_.array] = this.ctorArgs()[0];

      let instance: typeof this;
      instance = this;
      Object.defineProperty(instance, 'length', {
        get: function (this: HKT<Vector, T0>) {
          return this.Vector('_')('array').length;
        },
        set: function (this: HKT<Vector, T0>, length: number) {
          if (length < 0) {
            length = 0;
          }
          return this.Vector('_')('array').length = length;
        },
      });
      Object.defineProperty(instance, 'array', {
        get: function (this: HKT<Vector, T0>) {
          return this.Vector('_')('array');
        },
      });
      instance = instance.middleware(instance as HKT<Vector, T0>) as typeof instance;
      instance = new Proxy(instance, {
        get: (target, prop) => {
          let index: number;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            return target.Vector('_')('array')[index];
          }
          return target[prop];
        },
        set: (target, prop, value) => {
          let index: number;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            target.Vector('_')('array')[index] = value;
            return true;
          }
          target[prop] = value;
          return true;
        }
      });
      return instance;
    }),
    Vector => {
      Vector.prototype.Vector = callMethod(Vector, _) as typeof Vector['prototype']['Vector'];

      let Static = Vector.prototype.Vector.static;
      Static = Vector.prototype.Vector.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Vector, T.Any> => 
        target !== undefined && target !== null && target[_.Vector] === true
      );

      Vector.prototype.middleware = thisArg => thisArg;
      Vector.prototype.new = function<T1>(this: HKT<'Vector', T0>, array: T1[] = []) {
        return newVector(this, array);
      };
      Vector.prototype.newVector = function<T1>(this: HKT<'Vector', T0>, array: T1[] = []) {
        /* middleware is invoked in Vector's constructor so reset middleware to the default one to prevent recursion upon creation
         return this.new(array) as HKT<Vector, T1>;
         */
        let middleware = this.constructor.prototype.middleware;
        this.constructor.prototype.middleware = Vector.prototype.middleware;
        let other = this.new(array) as HKT<Vector, T1>;
        this.constructor.prototype.middleware = middleware;
        return other;
      };
      Vector.prototype.reduceL = function (this: HKT<'Vector', T0>, acc, fReduce) {
        let array = this.Vector('_')('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          acc = fReduce(acc, array[i], i, this as HKT<Vector, T0>);
        }
        return acc;
      };
      Vector.prototype.reduceR = function (this: HKT<'Vector', T0>, acc, fReduce) {
        let array = this.Vector('_')('array');
        for (let i = array.length - 1; !(i < 0); i--) {
          acc = fReduce(acc, array[i], i, this as HKT<Vector, T0>);
        }
        return acc;
      };
      
      Vector.prototype.map = function (this: HKT<'Vector', T0>, fMap) {
        type T1 = T.Function.Ret<typeof fMap>;
        return 0 ||
        this.reduceL(this.newVector<T1>(), (acc, value, index, thisArg) => {
          acc.push(fMap(value, index, thisArg as HKT<Vector, T0>));
          return acc;
        }) as HKT<Vector, T1>;
      };
      Vector.prototype.forEach = function (this: HKT<'Vector', T0>, callback) {
        this.reduceL(undefined, (_, value, index, thisArg) => {
          callback(value, index, thisArg as HKT<Vector, T0>);
          return _;
        });
      };
      Vector.prototype.some = function (this: HKT<'Vector', T0>, predicate) {
        let array = this.Vector('_')('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          if (predicate(array[i], i, this as HKT<Vector, T0>)) {
            return true;
          }
        }
        return false;
      };
      Vector.prototype.every = function (this: HKT<'Vector', T0>, predicate) {
        let array = this.Vector('_')('array');
        for (let i = 0, n = array.length; i ^ n; i++) {
          if (!predicate(array[i], i, this as HKT<Vector, T0>)) {
            return false;
          }
        }
        return true;
      };
      Vector.prototype.push = function (this: HKT<'Vector', T0>, ...values) {
        let array = this.Vector('_')('array');
        let prevLen = array.length;
        this.newVector(values).forEach(value => {
          array.push(value);
        });
        return array.length - prevLen;
      };
      Vector.prototype.findIndex = function (this: HKT<'Vector', T0>, predicate) {
        let thisArg = this;
        let array = this.Vector('_')('array');
        let findIndex: (i?: T.Int) => T.Int;
        findIndex = $.Y.trampoline(
          $.Y.Gen_tailrec((findIndex, [i = 0]) => {
            let value = array[i];
            return !(i ^ array.length) ? i : predicate(value, i, thisArg as HKT<Vector, T0>) ? i : findIndex(i + 1);
          })
        );
        let i = findIndex();
        return i ^ array.length ? i : -1;
      };
      Vector.prototype.find = function (this: HKT<'Vector', T0>, predicate) {
        let i = this.findIndex((value, index, thisArg) => predicate(value, index, thisArg as HKT<Vector, T0>));
        let array = this.Vector('_')('array');
        return i == -1 || !(i < array.length) ? undefined : array[i];
      };
      Vector.prototype.slice = function (this: HKT<'Vector', T0>, indexBegin = 0, indexEnd = this.Vector('_')('array').length) {
        let array = this.Vector('_')('array');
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
          $.Y.Gen_tailrec((slice, [index = indexBegin, acc = this.newVector() as typeof this]) => (
            index ^ indexEnd ? 
            slice(index + 1, (acc.push(array[index]), acc)) : 
            acc
          ))
        );
        return 0 ||
        slice() as HKT<Vector, T0>;
      };
      Vector.prototype.shiftN = function (this: HKT<'Vector', T0>, offset) {
        let array = this.Vector('_')('array');
        let n = 0;
        if (0 < offset) {
          n = min(array.length, offset);
        } else if (offset < 0) {
          n = min(array.length, -offset);
        }
        let shiftedVector: T0[] = [];// test
        if (0 < offset) {
          shiftedVector = this.newVector(array).slice(0, n).Vector('_')('array');
          for (let i = n, iEnd = array.length; i < iEnd; i++) {
            array[i - n] = array[i];
          }
        } else if (offset < 0) {
          shiftedVector = this.newVector(array).slice(-n).Vector('_')('array');
          /*for (let i = array.length - 1 - n; !(i < n); i--) {
            array[i + n] = array[i];
          }*/
        }
        array.length -= n;
        return 0 ||
        this.newVector(shiftedVector) as HKT<Vector, T0>;
      };
      Vector.prototype.splice = function (this: HKT<'Vector', T0>, indexBegin, removeCount, ...values) {
        let thisArg = this;
        let array = this.Vector('_')('array');
        while ((indexBegin >> 31) & 1) {
          indexBegin += array.length;
        }
        if (indexBegin > array.length) {
          indexBegin = array.length;
        }
        if (removeCount < 0) {
          throw new Error(`Arguments are invalid for removeCount=${removeCount}.`);
        }
        let valuesRemoved = this.newVector<T0>();
        for (let i = indexBegin, n = array.length; i < n; i++) {
          let iOffset = i - indexBegin;
          if (iOffset < values.length) {
            if (iOffset < removeCount) {
              valuesRemoved.Vector('_')('array')[iOffset] = array[i];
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
                  valuesRemoved.Vector('_')('array')[iOffset + j] = array[i + j];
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
        valuesRemoved as HKT<Vector, T0>;
      };
      Vector.prototype.join = function (this: HKT<'Vector', T0>, separator = '') {
        return this.reduceL('', (acc, value, i) => i ? `${acc}${separator}${value}` : `${value}`);
      };
      Vector.prototype.equal = function (this: HKT<'Vector', T0>, other, valueWiseEqual = (value0, value1) => value0 === value1) {
        let thisVector = this.Vector('_')('array');
        let otherVector = other.Vector('_')('array');
        if (thisVector.length == otherVector.length) {
          for (let i = 0, n = thisVector.length; i ^ n; i++) {
            if (!valueWiseEqual(thisVector[i], otherVector[i])) {
              return false;
            }
          }
          return true;
        }
        return false;
      };
      Vector.prototype.reverse = function (this: HKT<'Vector', T0>) {
        let array = this.Vector('_')('array');
        for (let i = 0, iEnd = array.length >> 1, n = array.length - 1; i ^ iEnd; i++) {
          let tmp = array[i];
          array[i] = array[n - i];
          array[n - i] = tmp;
        }
        return this as HKT<Vector, T0>;
      };
      Vector.prototype.toString = function (this: HKT<'Vector', T0>) {
        return this.Vector('_')('array').toString();
      };
      Vector.prototype.deleteAt = function (this: HKT<'Vector', T0>, index) {
        delete this[_.array][index];
      };
      Vector.prototype.concat = function (this: HKT<'Vector', T0>, rear: HKT<'Vector', T0>) {
        rear.forEach(value => {this.push(value)});
        return this as HKT<Vector, T0>;
      };

      return Vector;
    }
  )
);

let Vector = (function (): Vector.Class {
  let Vector: Vector.Class;
  Vector = (
    <T0>() => {
      let Vector:
        $.Class<HKT<'Vector', T0>, [array?: T0[]]> &
        HKT.Static<'Vector'> & 
        {hof: Vector.HigherOrderFunctions};
      Vector = (function (): $.Class<HKT<'Vector', T0>, [array?: T0[]]> {
        return 0 ||
        $.applyL(VectorSuper<'Vector', T0>())
        ($.applyR(_ => VectorMixin<'Vector', T0>()(_)))
        (_ => _);
      })() as typeof Vector;
      let cloneVector = () => VectorThunk<T0>();
      cloneVector = () => {
        let NextVector = VectorThunk<T0>();
        let callMethod = NextVector.prototype.Vector;
        $.Class.clone(Vector, NextVector);
        NextVector.prototype.Vector = callMethod;
        return NextVector;
      };

      Vector.static = Vector.prototype.Vector.static;
      Vector.static.static = Vector.static;

      Vector.static.ES6 = Vector as typeof Vector['ES6'];
      Vector.static.clone = cloneVector as typeof Vector['clone'];
      Vector.static.hof = {
        map: (
          <T0>(f: (_: T0) => T0) => 
          <TClass extends $.Class<HKT<Vector.Kind, T0>>>(Vector: TClass):
          TClass =>
          $.Class.override(Vector, 'middleware')
          (middleware => thisArg => middleware(thisArg).map(f)) as typeof Vector
        )
      };
      $.initializeProperties(Vector.static, Vector);
      return Vector;
    }
  ) as Vector.Class;
  let VectorThunk = Vector;
  Vector.Super = (
    <Vector extends Vector.Kind, T0>():
    $.Class<Vector.Template.Super<Vector, T0>, [array?: T0[]]> =>
    $.applyL
    (new $.Class<Vector.Template.Super<Vector, T0>, [array?: T0[]]>(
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
  let VectorSuper = Vector.Super;
  
  let Static = Vector().static;
  $.initializeProperties(Static, Vector, 'ES6', 'clone', 'is', 'hof');
  
  return Vector;
})();

interface Vector<T0 = T.Any> {}
interface Vector<T0>
extends
Vector.Template<'Vector', T0> {}

export {Vector, VectorMixin}
export default Vector;

import HKT = Vector.HKT;
let newVector = (
  <T0>(thisArg: HKT<'Vector', T.Any>, array?: T0[]): 
  HKT<'Vector', T0> => 
  new (thisArg.constructor/* || Vector<T0>()*/)(array)
);

declare module 'lib/data-structure/Vector/impl' {
  namespace Vector  {
    interface KindToHKT<T0> {
      'Vector T0': Vector<T0>;
      'Vector': Vector<T0>;
    }
  }
}