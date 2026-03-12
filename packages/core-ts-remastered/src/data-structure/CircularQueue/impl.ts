import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'

interface CircularQueueInternalKeys {
  readonly CircularQueue: unique symbol;
  readonly array: unique symbol;
  readonly capacity: unique symbol;
  readonly size: unique symbol;
  readonly indexFront: unique symbol;
  readonly wrapIndex: unique symbol;
}
const CircularQueueInternalKeys = {
  CircularQueue: Symbol(),
  array: Symbol(),
  capacity: Symbol(),
  size: Symbol(),
  indexFront: Symbol(),
  wrapIndex: Symbol(),
} as CircularQueueInternalKeys;
let _ = CircularQueueInternalKeys;
type _ = typeof _;

declare namespace CircularQueue {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<CircularQueue extends CircularQueue.Kind, T0> = KindToHKT<T0>[CircularQueue];

  interface Template<
    CircularQueue extends CircularQueue.Kind,
    T0
  > extends
  CircularQueue.Template.Super<CircularQueue, T0>,
  CircularQueue.Template.Mixin<CircularQueue, T0> {}

  namespace Template {
    interface Mixin<
      CircularQueue extends CircularQueue.Kind,
      T0
    > {
      [_.CircularQueue]: true;
      [_.array]: T0[];
      [_.capacity]: T.Int;
      [_.size]: T.Int;
      [_.indexFront]: T.Int;
      [_.wrapIndex]: (index: T.Int) => [indexWrapped: T.Int][0];
      CircularQueue: 
        CallMethod<
          <TKey extends keyof Mixin<CircularQueue, T0>>(key: TKey) => Mixin<CircularQueue, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<CircularQueue, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<CircularQueue, T0>};
      constructor: $.Class<HKT<CircularQueue, T0>>;
      newCircularQueue: (capacity?: T.Int) => HKT<CircularQueue, T0>;
      /** overridden */
      new: (capacity?: T.Int) => HKT<CircularQueue, T0>;
      clone: () => HKT<CircularQueue, T0>;

      enqueue: (value: T0) => void;
      enqueueSome: (...values: T0[]) => void;
      dequeue: () => [value: T0][0];
      resize: (capacity: T.Int) => [didResize: T.Bool][0];
      size: () => T.Int;
      isEmpty: () => T.Bool;
      updateAt: (f: (value: T0, index: T.Int, thisArg: HKT<CircularQueue, T0>) => T0, index: T.Int) => void;
      update: (f: (value: T0, index: T.Int, thisArg: HKT<CircularQueue, T0>) => T0, indexFrom?: T.Int, indexTo?: T.Int) => void;
      forEach: (f: (value: T0, index: T.Int, thisArg: HKT<CircularQueue, T0>) => void, indexFrom?: T.Int, indexTo?: T.Int) => void;

      iterator: () => $.Iterator<T0>;
    }
    interface Super<
      CircularQueue extends CircularQueue.Kind,
      T0
    > {
      ctorArgs: () => [capacity?: T.Int];
    }
  }

  namespace HKT {
    interface Static<
      CircularQueue extends CircularQueue.Kind,
      T0 = T.Any
    > {
      static: Static<CircularQueue, T0>;
      ES6: HKT.Static<CircularQueue, T0> & {
        new <T0>(capacity?: T.Int): HKT<CircularQueue, T0>;
        (capacity?: T.Int): void;
      };
      clone: () => Static<CircularQueue, T0>['ES6'];
      is: (target: T.Any) => target is HKT<CircularQueue, T.Any>;
      hof: CircularQueue.HigherOrderFunctions;
      capacity: T.Int;
      wrapIndex: (capacity: T.Int) => (index: T.Int) => [indexWrapped: T.Int][0];
    }
    interface Constructor<
      CircularQueue extends CircularQueue.Kind
    > extends HKT.Static<CircularQueue> {
      <T0>(): 
      $.Class<HKT<CircularQueue, T0>, [capacity?: T.Int]> &
      HKT.Static<CircularQueue, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'CircularQueue'> {}
  interface Constructor extends HKT.Constructor<'CircularQueue'> {}
  interface Class extends Constructor {
    Super: 
      <CircularQueue extends CircularQueue.Kind, T0>() => 
      $.Class<CircularQueue.Template.Super<CircularQueue, T0>, [capacity?: T.Int]>;
  }
}

let CircularQueueMixin = (
  <CircularQueue extends CircularQueue.Kind, T0>() =>
  new $.Mixin<CircularQueue.Template.Mixin<CircularQueue, T0>, CircularQueue.Template.Super<CircularQueue, T0>>(
    new $.Class(function (this) {
      this[_.CircularQueue] = true;
      let [capacity = this.CircularQueue.static.capacity] = this.ctorArgs();
      (this[_.array] = []).length = this[_.capacity] = capacity;
      this[_.size] = 0;
      this[_.indexFront] = 0;
    }),
    CircularQueue => {
      CircularQueue.prototype.CircularQueue = callMethod(CircularQueue, _) as typeof CircularQueue['prototype']['CircularQueue'];

      let Static = CircularQueue.prototype.CircularQueue.static;
      Static = CircularQueue.prototype.CircularQueue.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<CircularQueue, T.Any> => 
        target !== undefined && target !== null && target[_.CircularQueue] === true
      );
      Static.capacity = 1e2;
      Static.wrapIndex = (
        capacity =>
        index =>
        index % capacity
      );
      
      CircularQueue.prototype.new = function(this: HKT<'CircularQueue', T0>, capacity) {
        return newCircularQueue(this, capacity) as HKT<CircularQueue, T0>;
      };
      CircularQueue.prototype.newCircularQueue = function (this: HKT<'CircularQueue', T0>, capacity) {
        return this.new(capacity) as HKT<CircularQueue, T0>;
      };

      CircularQueue.prototype[_.wrapIndex] = function (this: HKT<'CircularQueue', T0>, index) {
        return Static.wrapIndex(this[_.capacity])(index);
      };
      CircularQueue.prototype.enqueue = function (this: HKT<'CircularQueue', T0>, value) {
        if (this[_.capacity] < this[_.size] + 1) {
          this.resize(this[_.capacity] << 1);
        }
        this[_.array][this[_.wrapIndex](this[_.indexFront] + this[_.size])] = value;
        this[_.size]++;
      };
      CircularQueue.prototype.enqueueSome = function (this: HKT<'CircularQueue', T0>, ...values) {
        let newSize = this[_.size] + values.length;
        if (this[_.capacity] < newSize) {
          let newCapacity = this[_.capacity] << 1;
          while (newCapacity < newSize) {
            newCapacity <<= 1;
          }
          this.resize(newCapacity);
        }
        let iRear = this[_.indexFront] + this[_.size];
        for (let i = 0, n = values.length; i ^ n; i++) {
          this[_.array][this[_.wrapIndex](iRear + i)] = values[i];
        }
        this[_.size] = newSize;
      };
      CircularQueue.prototype.dequeue = function (this: HKT<'CircularQueue', T0>) {
        if (this[_.size] > 0) {
          let value = this[_.array][this[_.indexFront]];
          delete this[_.array][this[_.indexFront]];
          this[_.indexFront] = this[_.wrapIndex](this[_.indexFront] + 1);
          let halfCapacity = this[_.capacity] >> 1;
          if ((--this[_.size]) < halfCapacity) {
            this.resize(halfCapacity);
          }
          return value;
        }
        throw new Error;
      };
      CircularQueue.prototype.resize = function (this: HKT<'CircularQueue', T0>, capacity) {
        let didResize: T.Bool = false;
        if (capacity < this[_.size]) {
        } else {
          didResize = true;
          if (this[_.capacity] < capacity) {
            this[_.array].length = capacity;
            let countMove = this[_.wrapIndex](this[_.indexFront] + this[_.size]);
            moveArray(this[_.array], 0, this[_.array], this[_.capacity], countMove);
          } else {
            let newArray: T0[] = [];
            newArray.length = capacity;
            moveArray(this[_.array], this[_.indexFront], newArray, 0, this[_.size]);
            this[_.indexFront] = 0;
            this[_.array] = newArray;
          }
          this[_.capacity] = capacity;
        }
        return didResize;
      };
      CircularQueue.prototype.size = function (this: HKT<'CircularQueue', T0>) {
        return this[_.size];
      };
      CircularQueue.prototype.isEmpty = function (this: HKT<'CircularQueue', T0>) {
        return this[_.size] == 0;
      };
      CircularQueue.prototype.updateAt = function (this: HKT<'CircularQueue', T0>, f, index) {
        let i = this[_.wrapIndex](this[_.indexFront] + index);
        this[_.array][i] = f(this[_.array][i], i, this);
      }
      CircularQueue.prototype.update = function (this: HKT<'CircularQueue', T0>, f, indexFrom = 0, indexTo = this[_.size]) {
        for (let index = indexFrom; index < indexTo; index++) {
          this.updateAt(f, index);
        }
      }
      CircularQueue.prototype.forEach = function (this: HKT<'CircularQueue', T0>, f, indexFrom = 0, indexTo = this[_.size]) {
        for (let index = indexFrom; index < indexTo; index++) {
          f(this[_.array][index], index, this);
        }
      }
      CircularQueue.prototype.iterator = function (this: HKT<'CircularQueue', T0>) {
        let iterate: (index?: T.Int) => $.Iterator<T0>;
        iterate = $.Iterator.Y(iterate => (index = 0) => (
          (index != this[_.size]) ?
          new $.Iterator.ES6(() => iterate(index + 1), this[_.array][this[_.wrapIndex](this[_.indexFront] + index)]) :
          new $.Iterator.ES6(() => this[_.array][this[_.wrapIndex](this[_.indexFront] + index)], $.placeholder()).skip()
        ));
        return iterate();
      };

      let moveArray: <T>(from: T[], iFrom: T.Int, to: T[], iTo: T.Int, count: T.Int) => void;
      moveArray = (from, iFrom, to, iTo, count) => {
        let wrapFrom = Static.wrapIndex(from.length);
        let wrapTo = Static.wrapIndex(to.length);
        for (let i = 0; i ^ count; i++) {
          let iTo_ = wrapTo(iTo + i);
          let iFrom_ = wrapFrom(iFrom + i);
          to[iTo_] = from[iFrom_];
          delete from[iFrom_];
        }
      };

      return CircularQueue;
    }
  )
);

let CircularQueue = (function (): CircularQueue.Class {
  let CircularQueue: CircularQueue.Class;
  CircularQueue = (
    <T0>() => {
      let CircularQueue: 
        $.Class<HKT<'CircularQueue', T0>, [capacity?: T.Int]> &
        HKT.Static<'CircularQueue'> & 
        {hof: CircularQueue.HigherOrderFunctions};
      CircularQueue = (function () {
        let CircularQueue: $.Class<HKT<'CircularQueue', T0>, [capacity?: T.Int]>;
        CircularQueue = (
          $.applyL(CircularQueueSuper<'CircularQueue', T0>())
          ($.applyR(_ => CircularQueueMixin<'CircularQueue', T0>()(_)))
          (_ => _)
        );
        return CircularQueue;
      })() as typeof CircularQueue;
      let cloneCircularQueue = () => {
        let NextCircularQueue = CircularQueueThunk<T0>();
        let callMethod = NextCircularQueue.prototype.CircularQueue;
        $.Class.clone(CircularQueue, NextCircularQueue);
        NextCircularQueue.prototype.CircularQueue = callMethod;
        NextCircularQueue.capacity = CircularQueue.capacity;
        return NextCircularQueue;
      };

      CircularQueue.static = CircularQueue.prototype.CircularQueue.static;
      CircularQueue.static.static = CircularQueue.static;

      CircularQueue.static.ES6 = CircularQueue as typeof CircularQueue['ES6'];
      CircularQueue.static.clone = cloneCircularQueue as typeof CircularQueue['clone'];
      CircularQueue.static.hof = {};
      $.initializeProperties(CircularQueue.static, CircularQueue);
      
      return CircularQueue;
    }
  ) as CircularQueue.Constructor as CircularQueue.Class;
  let CircularQueueThunk = CircularQueue;
  CircularQueue.Super = (
    <CircularQueue extends CircularQueue.Kind, T0>():
    $.Class<CircularQueue.Template.Super<CircularQueue, T0>, [capacity?: T.Int]> =>
    $.applyL
    (new $.Class<CircularQueue.Template.Super<CircularQueue, T0>, [capacity?: T.Int]>(
      function (this, capacity) {
        this.ctorArgs = () => [capacity];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let CircularQueueSuper = CircularQueue.Super;

  let Static = CircularQueue().static;
  $.initializeProperties(Static, CircularQueue, 'ES6', 'clone', 'is', 'hof', 'capacity', 'wrapIndex');

  return CircularQueue;
})();

interface CircularQueue<T0 = T.Any> {}
interface CircularQueue<T0>
extends
CircularQueue.Template<'CircularQueue', T0> {}

export {CircularQueue, CircularQueueMixin}
export default CircularQueue;

import HKT = CircularQueue.HKT;
let newCircularQueue = (
  <T0>(thisArg: HKT<'CircularQueue', T.Any>, capacity?: T.Int): 
  HKT<'CircularQueue', T0> => 
  new (thisArg.constructor/* || CircularQueue<T0>()*/)(capacity)
);

declare module 'lib/data-structure/CircularQueue/impl' {
  namespace CircularQueue  {
    interface KindToHKT<T0> {
      'CircularQueue T0': CircularQueue<T0>;
      'CircularQueue': CircularQueue<T0>;
    }
  }
}