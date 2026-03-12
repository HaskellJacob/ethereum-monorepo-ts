import {Class} from '@packages/core/common/Class'
import {pick, apply, apply_} from '@packages/core/common'
import {trampoline, trampoline_, Trampoline} from '@packages/core/common/trampoline'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolVector = Symbol('Vector<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace Vector {
  interface Class<TValue> {
    [SymbolVector]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TVector extends Vector.Class<TValue>> extends Vector.Class<TValue>, Fields.Template<TValue, TVector>, Methods.Template<TValue, TVector> {}

  namespace Fields {
    interface Template<TValue, TVector extends Vector.Class<TValue>> {
      set length(_: T.Int);
			get length(): T.Int;
			array: TValue[];
    }
  }
  interface Fields<TValue> extends Fields.Template<TValue, Vector<TValue>> {}

  namespace Methods {
    interface Template<TValue, TVector extends Vector.Class<TValue>> {
      forEach: (this: TVector, callback: (value: TValue, index: T.Int, vector: TVector) => void) => void;
      push: (this: TVector, value: TValue) => [numValues: 1 | 0][0];
      push_: (this: TVector, ...values: TValue[]) => [numValues: T.Int][0];
      unshift: (this: TVector, value: TValue) => [numValues: 1 | 0][0];
      pop: (this: TVector) => [valueRemoved: TValue | undefined][0];
      shift: (this: TVector) => [valueRemoved: TValue | undefined][0];
      map: <TNewValue>(this: TVector, fn: (value: TValue, index: T.Int, vector: TVector) => TNewValue) => Vector.Class<TNewValue>;
      reduceL: <TAcc>(this: TVector, reducer: (acc: TAcc, value: TValue, index: T.Int, vector: TVector) => TAcc, seed: TAcc) => [acc: TAcc][0];
      reduceR: <TAcc>(this: TVector, reducer: (acc: TAcc, value: TValue, index: T.Int, vector: TVector) => TAcc, seed: TAcc) => [acc: TAcc][0];
      findIndex: (this: TVector, predicate: (value: TValue, index: T.Int, vector: TVector) => T.Bool) => [index: T.Int][0];
      find: (this: TVector, predicate: (value: TValue, index: T.Int, vector: TVector) => T.Bool) => TValue | undefined;
      slice: (this: TVector, indexBegin?: T.Int, indexEnd?: T.Int) => [newVector: TVector][0];
      shiftN: (this: TVector, offset: T.Int) => [valuesRemoved: TVector][0];
      splice: (this: TVector, indexBegin: T.Int, removeCount: T.Int, ...values: TValue[]) => [valuesRemoved: Vector<TValue>][0];
      join: (this: TVector, separator?: T.String) => T.String;
      equal: (this: TVector, another: TVector, valueWiseEqual?: (value0: TValue, value1: TValue) => T.Bool) => T.Bool;
      reverse: (this: TVector) => TVector;
      toString: (this: TVector) => T.String;
    }
  }
  interface Methods<TValue> extends Methods.Template<TValue, Vector<TValue>> {}

  interface Constructor {
    <TValue>(array?: TValue[]): Class.Constructor<Vector<TValue>, [newArray?: TValue[]]>;
  }
}
interface Vector<TValue> 
extends 
Vector.Template<TValue, Vector<TValue>>,
Fluent.Template<Vector<TValue>> {
  [index: number]: TValue;
  map: <TNewValue>(this: Vector<TValue>, fn: (value: TValue, index: number, vector: Vector<TValue>) => TNewValue) => Vector<TNewValue>;
}
let methods = listMethods<Vector<any>>()(
  'forEach',
  'push',
  'push_',
  'unshift',
  'pop',
  'shift',
  'map',
  'reduceL',
  'reduceR',
  'findIndex',
  'find',
  'slice',
  'shiftN',
  'splice',
  'join',
  'equal',
  'reverse',
  'toString'
);
let Vector = (function (): Vector.Constructor {
  let Vector = <TValue>(array: TValue[] = []) => (
    (function (Fluent) {
      let Vector = Class.extend_({Fluent})(_ => (
        Class.create(function (this: Vector<TValue>, newArray?: TValue[]) {
          (new (Fn(_.Fluent))).call(this);
          if (newArray) {
            this.array = newArray;
          } else {
            this.array = array;
          }
          Object.defineProperty(this, 'length', {
            get: function (this: Vector<TValue>) {
              return this.array.length;
            },
            set: function (this: Vector<TValue>, _: number) {
              if (_ < 0) {
                _ = 0;
              }
              return this.array.length = _;
            },
          });
        }, prototype => pick(prototype, ...methods))
      ));
      let ProxiedVector = apply(Vector)((Vector): typeof Vector => (
        Class.create(function (this, newArray) {
          let instance: typeof this;
          instance = new Proxy(new Vector(newArray), {
            get: (target, prop) => {
              let index: number;
              if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                return target.array[index];
              }
              return target[prop];
            },
            set: (target, prop, value) => {
              let index: number;
              if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                target.array[index] = value;
                return true;
              }
              target[prop] = value;
              return true;
            }
          });
          return instance;
        })
      ));
      Vector.prototype.forEach = function (this, callback) {
        for (let i = 0, n = this.array.length; i ^ n; i++) {
          callback(this.array[i], i, this);
        }
      };
      Vector.prototype.push = function (this, value) {
        let prevLength = this.array.length;
        this.array[this.array.length] = value;
        let num = this.array.length - prevLength;
        if (num == 1) {
          return 1;
        } else if (num == 0) {
          return 0;
        }
        throw new Error(`The value is incorrectly inserted for value=${value}.`);
      };
      Vector.prototype.push_ = function (this, ...values) {
        let num = 0;
        (new (Vector_(values))).forEach(value => {
          num += this.push(value);
        });
        return num;
      };
      Vector.prototype.unshift = function (this, value) {
        let prevLength = this.length;
        if (this.length) {
          let vector = this;
          trampoline<void>()((i: number) => shiftR => {
            if (i) {
              vector[i] = vector[i - 1];
              return shiftR(i - 1);
            }
          })(this.length);
        }
        this[0] = value;
        let num = this.length - prevLength;
        if (num == 1) {
          return 1;
        } else if (num == 0) {
          return 0;
        }
        throw new Error(`The value is incorrectly inserted for value=${value}.`);
      };
      Vector.prototype.pop = function (this) {
        let n = this.array.length;
        if (n ^ 0) {
          return this.array[n - 1];
        }
        return undefined;
      };
      Vector.prototype.shift = function (this) {
        if (this.length) {
          let element = this[0];
          let vector = this;
          trampoline<void>()((i: number) => shiftL => {
            if (i ^ vector.length) {
              vector[i - 1] = vector[i];
              return shiftL(i + 1);
            }
            vector.length--;
          })(1);
          return element;
        }
        return undefined;
      };
      Vector.prototype.reduceL = function (this, reducer, seed) {
        let acc = seed;
        for (let i = 0, n = this.array.length; i ^ n; i++) {
          acc = reducer(acc, this.array[i], i, this);
        }
        return acc;
      };
      Vector.prototype.reduceL = function (this, reducer, seed) {
        let vector = this, n = vector.length;
        let reduce = trampoline<typeof seed>()((i: number = 0, acc: typeof seed = seed) => reduce => (
          i ^ n ? reduce(i + 1, reducer(acc, vector[i], i, vector)) : acc
        ));
        return reduce();
      };
      Vector.prototype.reduceR = function (this, reducer, seed) {
        let vector = this;
        let reduce = trampoline<typeof seed>()((i: T.Int = vector.length, acc: typeof seed = seed) => reduce => (
          i ? reduce(--i, reducer(acc, vector[i], i, vector)) : acc
        ));
        return reduce();
      };
      Vector.prototype.findIndex = function (this, predicate) {
        let vector = this;
        let index = trampoline<number>()((i: number = 0) => findIndex => {
          let value = vector[i];
          return !(i ^ vector.length) ? i : predicate(value, i, vector) ? i : findIndex(i + 1);
        });
        let i = index();
        return i ^ vector.length ? i : -1;
      };
      Vector.prototype.find = function (this, predicate) {
        let i = this.findIndex(predicate);
        return i == -1 || !(i < this.length) ? undefined : this[i];
      };
      Vector.prototype.map = function (this, fn) {
        type TNewValue = ReturnType<typeof fn>;
        return (
          this.reduceL((acc, value, i, vector) => {
            acc.push(fn(value, i, vector));
            return acc;
          }, new (Vector_<TNewValue>([])))
        );
      };
      Vector.prototype.slice = function (this, indexBegin = 0, indexEnd = this.length) {
        while ((indexBegin >> 31) & 1) {
          indexBegin += this.length;
        }
        while ((indexEnd >> 31) & 1) {
          indexEnd += this.length;
        }
        if (indexEnd < indexBegin) {
          throw new Error(`The range is invalid for indexBegin=${indexBegin} and indexEnd=${indexEnd}.`);
        }
        let vector = this;
        let slice = trampoline<typeof this>()((index: T.Int = indexBegin, acc: typeof this = new (Vector_([]))) => push => (
          index ^ indexEnd ? push(index + 1, acc.fluent(acc.push)(vector[index])) : acc
        ));
        return slice();
      };
      Vector.prototype.splice = function (this, indexBegin, removeCount, ...values) {
        while ((indexBegin >> 31) & 1) {
          indexBegin += this.length;
        }
        if (indexBegin > this.length) {
          indexBegin = this.length;
        }
        if (removeCount < 0) {
          throw new Error(`Arguments are invalid for removeCount=${removeCount}.`);
        }
        let valuesRemoved = new (Vector_<TValue>([]));
        for (let i = indexBegin, n = this.length; i < n; i++) {
          let iOffset = i - indexBegin;
          if (iOffset < values.length) {
            if (iOffset < removeCount) {
              valuesRemoved[iOffset] = this[i];
              this[i] = values[iOffset];
            } else {
              let offset = values.length - iOffset;
              for (let j = n; (j--) ^ i;) {
                this[j + offset] = this[j];
              }
              for (let j = 0; j ^ offset; j++) {
                this[i + j] = values[iOffset + j];
              }
              break;
            }
          } else {
            if (iOffset < removeCount) {
              let offset = removeCount - iOffset;
              for (let j = 0; j < offset; j++) {
                if (i + j < n) {
                  valuesRemoved[iOffset + j] = this[i + j];
                }
              }
              for (let j = i + offset; j < n; j++) {
                this[j - offset] = this[j];
              }
    
              //console.log({ln: this.length, offset, indexBegin});
              //console.log(this.array);
              if (this.length - offset < indexBegin) {
                this.length = indexBegin;
              } else {
                this.length -= offset;
              }
              //this.length -= offset;
            }
            break;
          }
        }
        // insert remaining values
        for (let i = this.length, n = indexBegin + values.length; i < n; i++) {
          //this[i] = values[values.length - n + i];
          this[i] = values[i - indexBegin];
        }
        return valuesRemoved;
      };
      Vector.prototype.join = function (this, separator = '') {
        return this.reduceL((acc, value, i) => i ? `${acc}${separator}${value}` : `${value}`, '');
      };
      Vector.prototype.equal = function (this, another, valueWiseEqual = (value0, value1) => value0 === value1) {
        if (this.array.length == another.array.length) {
          for (let i = 0, n = this.array.length; i ^ n; i++) {
            if (!valueWiseEqual(this.array[i], another.array[i])) {
              return false;
            }
          }
          return true;
        }
        return false;
      };
      Vector.prototype.reverse = function (this) {
        for (let i = 0, iEnd = this.length >> 1, n = this.length - 1; i ^ iEnd; i++) {
          let tmp = this[i];
          this[i] = this[n - i];
          this[n - i] = tmp;
        }
        return this;
      };
      Vector.prototype.shiftN = function (this, offset) {
        let n = 0;
        if (0 < offset) {
          n = min(this.length, offset);
        } else if (offset < 0) {
          n = min(this.length, -offset);
        }
        if (0 < offset) {
          for (let i = n, iEnd = this.length; i < iEnd; i++) {
            this[i - n] = this[i];
          }
        } else if (offset < 0) {
          for (let i = this.length - 1 - n; !(i < n); i--) {
            this[i + n] = this[i];
          }
        }
        this.length -= n;
        return new (Vector_<TValue>());
      };
      Vector.prototype.toString = function (this) {
        return this.array.toString();
      };
      return ProxiedVector;
    })(Fluent())
  );
  return Vector;
})();
let Vector_ = Vector;
let min = StrictWeakOrdering.min<T.Int>((a, b) => a < b);

export {Vector}