import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'

interface VectorSymbols {
  readonly Vector: unique symbol;
  readonly TValue: unique symbol;
  readonly array: unique symbol;
}
const VectorSymbols = {
  Vector: Symbol('Vector'),
  TValue: Symbol('TValue'),
  array: Symbol('array'),
} as VectorSymbols;
let _ = VectorSymbols;

declare namespace Vector {
  interface Class<TValue> {
    [_.Vector]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TVector extends Vector.Class<TValue>> extends Vector.Class<TValue> {
    [_.array]: TValue[];
    Vector: <TName extends keyof (typeof _)>(this: TVector, name: TName) => Vector<TValue>[(typeof _)[TName]];
    set length(_: T.Int);
		get length(): T.Int;
    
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
  interface Constructor {
    <TValue = T.Any>(): C.Class<Vector<TValue>> & C.Class<{}, [array?: TValue[]]>;
  }
  interface Static {
    Base: <TValue>() => C.Class<Vector.Base<TValue> & Fluent.Base, [array?: TValue[]]>;
    proxify: <TVectorClass extends C.Class<Vector>>(VectorClass: TVectorClass) => TVectorClass;
  }

  /*interface Base<TValue> extends T.Object.Pick<Vector<TValue>, typeof _['array']> {
    newVector: <TNewValue = TValue>(array?: TNewValue[]) => Vector<TNewValue>;
  }*/
  namespace Base {
    interface Template<TValue, TVector extends Vector.Class<TValue> = Vector<TValue>> 
    extends 
    T.Object.Pick<Vector.Template<TValue, TVector>, typeof _['array']> {
      newVector: <TNewValue = TValue>(array?: TNewValue[]) => Vector<TNewValue>;
    }
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface Vector<TValue = T.Any> 
  extends 
  Vector.Template<TValue, Vector<TValue>>, Vector.Base.Template<TValue, Vector<TValue>>,
  Fluent.Template<Vector<TValue>>, Fluent.Base.Template<Vector<TValue>> {
  map: <TNewValue>(this: Vector<TValue>, fn: (value: TValue, index: T.Int, vector: Vector<TValue>) => TNewValue) => Vector<TNewValue>;
}
let VectorMixin = <TValue>() => new C.Mixin<
  C.Class<Vector<TValue>>, 
  C.Class<Vector.Base<TValue>>
>(
  (SuperClass, enhanceThis, ThisClassThunk) => {
    let Vector = new C.Class<Vector<TValue>>(function (this) {
      this[_.Vector] = true;
      Object.defineProperty(this, 'length', {
        get: function (this: Vector<TValue>) {
          return this[_.array].length;
        },
        set: function (this: Vector<TValue>, length: number) {
          if (length < 0) {
            length = 0;
          }
          return this[_.array].length = length;
        },
      });
    });
    Vector.prototype.Vector = function (this, name) {
      return this[_[name]];
    };
    Vector.prototype.forEach = function (this, callback) {
      for (let i = 0, n = this[_.array].length; i ^ n; i++) {
        callback(this[_.array][i], i, this);
      }
    };
    Vector.prototype.push = function (this, value) {
      let prevLength = this[_.array].length;
      this[_.array][this[_.array].length] = value;
      let num = this[_.array].length - prevLength;
      if (num == 1) {
        return 1;
      } else if (num == 0) {
        return 0;
      }
      throw new Error(`The value is incorrectly inserted for value=${value}.`);
    };
    Vector.prototype.push_ = function (this, ...values) {
      let num = 0;
      enhanceThis(this).newVector(values).forEach(value => {
        num += this.push(value);
      });
      /*new (ThisClassThunk())(values).forEach(value => {
        num += this.push(value);
      });*/
      return num;
    };
    Vector.prototype.unshift = function (this, value) {
      let prevLength = this.length;
      if (this.length) {
        let vector = this;
        U.trampoline<void>()((i: number) => shiftR => {
          if (i) {
            vector[_.array][i] = vector[_.array][i - 1];
            return shiftR(i - 1);
          }
        })(this.length);
      }
      this[_.array][0] = value;
      let num = this.length - prevLength;
      if (num == 1) {
        return 1;
      } else if (num == 0) {
        return 0;
      }
      throw new Error(`The value is incorrectly inserted for value=${value}.`);
    };
    Vector.prototype.pop = function (this) {
      let n = this[_.array].length;
      if (n ^ 0) {
        return this[_.array][n - 1];
      }
      return undefined;
    };
    Vector.prototype.shift = function (this) {
      if (this.length) {
        let element = this[_.array][0];
        let vector = this;
        U.trampoline<void>()((i: number) => shiftL => {
          if (i ^ vector.length) {
            vector[_.array][i - 1] = vector[_.array][i];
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
      for (let i = 0, n = this[_.array].length; i ^ n; i++) {
        acc = reducer(acc, this[_.array][i], i, this);
      }
      return acc;
    };
    Vector.prototype.reduceL = function (this, reducer, seed) {
      let vector = this, n = vector.length;
      let reduce = U.trampoline<typeof seed>()((i: number = 0, acc: typeof seed = seed) => reduce => (
        i ^ n ? reduce(i + 1, reducer(acc, vector[_.array][i], i, vector)) : acc
      ));
      return reduce();
    };
    Vector.prototype.reduceR = function (this, reducer, seed) {
      let vector = this;
      let reduce = U.trampoline<typeof seed>()((i: T.Int = vector.length, acc: typeof seed = seed) => reduce => (
        i ? reduce(--i, reducer(acc, vector[_.array][i], i, vector)) : acc
      ));
      return reduce();
    };
    Vector.prototype.findIndex = function (this, predicate) {
      let vector = this;
      let index = U.trampoline<number>()((i: number = 0) => findIndex => {
        let value = vector[_.array][i];
        return !(i ^ vector.length) ? i : predicate(value, i, vector) ? i : findIndex(i + 1);
      });
      let i = index();
      return i ^ vector.length ? i : -1;
    };
    Vector.prototype.find = function (this, predicate) {
      let i = this.findIndex(predicate);
      return i == -1 || !(i < this.length) ? undefined : this[_.array][i];
    };
    Vector.prototype.map = function (this, fn) {
      type TNewValue = ReturnType<typeof fn>;
      return (
        this.reduceL((acc, value, i, vector) => {
          acc.push(fn(value, i, vector));
          return acc;
        }, enhanceThis(this).newVector<TNewValue>([]))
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
      let slice = U.trampoline<typeof this>()((index: T.Int = indexBegin, acc: typeof this = enhanceThis(this).newVector()) => push => (
        index ^ indexEnd ? push(index + 1, acc.fluent(acc.push)(vector[_.array][index])) : acc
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
      let valuesRemoved = enhanceThis(this).newVector();
      for (let i = indexBegin, n = this.length; i < n; i++) {
        let iOffset = i - indexBegin;
        if (iOffset < values.length) {
          if (iOffset < removeCount) {
            valuesRemoved[_.array][iOffset] = this[_.array][i];
            this[_.array][i] = values[iOffset];
          } else {
            let offset = values.length - iOffset;
            for (let j = n; (j--) ^ i;) {
              this[_.array][j + offset] = this[_.array][j];
            }
            for (let j = 0; j ^ offset; j++) {
              this[_.array][i + j] = values[iOffset + j];
            }
            break;
          }
        } else {
          if (iOffset < removeCount) {
            let offset = removeCount - iOffset;
            for (let j = 0; j < offset; j++) {
              if (i + j < n) {
                valuesRemoved[_.array][iOffset + j] = this[_.array][i + j];
              }
            }
            for (let j = i + offset; j < n; j++) {
              this[_.array][j - offset] = this[_.array][j];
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
        //this[_.array][i] = values[values.length - n + i];
        this[_.array][i] = values[i - indexBegin];
      }
      return valuesRemoved;
    };
    Vector.prototype.join = function (this, separator = '') {
      return this.reduceL((acc, value, i) => i ? `${acc}${separator}${value}` : `${value}`, '');
    };
    Vector.prototype.equal = function (this, another, valueWiseEqual = (value0, value1) => value0 === value1) {
      if (this[_.array].length == another[_.array].length) {
        for (let i = 0, n = this[_.array].length; i ^ n; i++) {
          if (!valueWiseEqual(this[_.array][i], another[_.array][i])) {
            return false;
          }
        }
        return true;
      }
      return false;
    };
    Vector.prototype.reverse = function (this) {
      for (let i = 0, iEnd = this.length >> 1, n = this.length - 1; i ^ iEnd; i++) {
        let tmp = this[_.array][i];
        this[_.array][i] = this[_.array][n - i];
        this[_.array][n - i] = tmp;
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
          this[_.array][i - n] = this[_.array][i];
        }
      } else if (offset < 0) {
        for (let i = this.length - 1 - n; !(i < n); i--) {
          this[_.array][i + n] = this[_.array][i];
        }
      }
      this.length -= n;
      return enhanceThis(this).newVector();
    };
    Vector.prototype.toString = function (this) {
      return this[_.array].toString();
    };
    return Vector;
  }
);
let Vector = (function (): Vector.Constructor & Vector.Static {
  let Vector: Vector.Constructor;
  Vector = <TValue>() => {
    let Vector = (
      C.mix(VectorBase<TValue>())
      .with(
        VectorMixin<TValue>(), 
        FluentMixin,
      )
      .Class()
    );
    return proxify(Vector);
  };
  let VectorBase = <TValue>() => (function () {
    let VectorBase = new C.Class<Vector.Base<TValue> & Fluent.Base, [array?: TValue[]]>(
      function (this, array = []) {
        this[_.array] = array;
      }
    );
    VectorBase.prototype.newVector = function (array = []) {
      type TValue = (typeof array)[number];
      return new (VectorAlias<TValue>())(array);
    };
    VectorBase.prototype.newFluent = function () {
      return new Fluent;
    };
    return VectorBase;
  })();
  let proxify: Vector.Static['proxify'];
  proxify = Vector => (
    U.apply(Vector)((Vector): typeof Vector => {
      let VectorProxy: typeof Vector = (
        new C.Class(function (this, ...args) {
          let instance: typeof this;
          instance = new Proxy(new Vector(...args), {
            get: (target, prop) => {
              let index: number;
              if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                return target[_.array][index];
              }
              return target[prop];
            },
            set: (target, prop, value) => {
              let index: number;
              if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                target[_.array][index] = value;
                return true;
              }
              target[prop] = value;
              return true;
            }
          });
          return instance;
        }) as typeof Vector
      );
      P.Object.deepMerge(VectorProxy.prototype, Vector.prototype);
      return VectorProxy;
    })
  );
  return P.Object.assign(Vector, {
    proxify,
    Base: VectorBase,
  });
})();
let VectorAlias = Vector;
let min = C.StrictWeakOrdering.min<T.Int>((a, b) => a < b);

export {Vector, VectorMixin, VectorSymbols}