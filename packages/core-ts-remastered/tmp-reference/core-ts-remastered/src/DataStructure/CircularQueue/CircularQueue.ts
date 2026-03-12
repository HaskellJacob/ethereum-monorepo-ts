import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'

interface CircularQueueSymbols {
  readonly CircularQueue: unique symbol;
  readonly TValue: unique symbol;
  readonly array: unique symbol;
  readonly capacity: unique symbol;
  readonly size: unique symbol;
  readonly iFront: unique symbol;
  readonly wrapIndex: unique symbol;
}
const CircularQueueSymbols = {
  CircularQueue: Symbol('CircularQueue<TValue>'),
  TValue: Symbol('TValue'),
  array: Symbol('array'),
  capacity: Symbol('capacity'),
  size: Symbol('size'),
  iFront: Symbol('iFront'),
  wrapIndex: Symbol('wrapIndex'),
} as CircularQueueSymbols;
let _ = CircularQueueSymbols;

declare namespace CircularQueue {
  interface Class<TValue> {
    [_.CircularQueue]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TCircularQueue extends CircularQueue.Class<TValue>> extends CircularQueue.Class<TValue> {
    CircularQueue: <TName extends keyof (typeof _)>(this: CircularQueue<TValue>, name: TName) => CircularQueue<TValue>[(typeof _)[TName]];
    /** size <= capacity = array.length */
    [_.array]: TValue[];
    [_.capacity]: T.Int;
    [_.size]: T.Int;
    [_.iFront]: T.Int;
    [_.wrapIndex]: (this: CircularQueue<TValue>, index: T.Int) => [wrappedIndex: T.Int][0];
    enqueue: (this: TCircularQueue, value: TValue) => void;
    enqueueSome: (this: TCircularQueue, ...values: TValue[]) => void;
    dequeue: (this: TCircularQueue) => [value: TValue][0];
    resize: (this: TCircularQueue, capacity: T.Int) => [didResize: T.Bool][0];
    size: (this: TCircularQueue) => T.Int;
    isEmpty: (this: TCircularQueue) => T.Bool;
  }
  interface Constructor {
    <TValue = T.Any>(): C.Class<CircularQueue<TValue>, [capacity?: T.Int]>;
  }
  interface Static {
    [_.wrapIndex]: (capacity: T.Int) => (index: T.Int) => [wrappedIndex: T.Int][0];
  }
  namespace Base {
    interface Template<TValue, TCircularQueue extends CircularQueue.Class<TValue>> {}
  }
}
interface CircularQueue<TValue = T.Any> 
extends 
CircularQueue.Template<TValue, CircularQueue<TValue>> {
}
let CircularQueue = (function (): CircularQueue.Constructor & CircularQueue.Static {
  let CircularQueue: CircularQueue.Constructor;
  CircularQueue = <TValue = T.Any>() => (function () {
    let CircularQueue = new C.Class<CircularQueue<TValue>, [capacity?: T.Int]>(
      function (this, capacity = 1e2) {
        this[_.CircularQueue] = true;
        this[_.TValue] = U.placeholder();
        (this[_.array] = []).length = this[_.capacity] = capacity;
        this[_.size] = 0;
        this[_.iFront] = 0;
      }
    );
    CircularQueue.prototype[_.wrapIndex] = function (this, index) {
      return wrapIndex(this[_.capacity])(index);
    };
    CircularQueue.prototype.enqueue = function (this, value) {
      if (this[_.capacity] < this[_.size] + 1) {
        this.resize(this[_.capacity] << 1);
      }
      this[_.array][this[_.wrapIndex](this[_.iFront] + this[_.size])] = value;
      this[_.size]++;
    };
    CircularQueue.prototype.enqueueSome = function (this, ...values) {
      let newSize = this[_.size] + values.length;
      if (this[_.capacity] < newSize) {
        let newCapacity = this[_.capacity] << 1;
        while (newCapacity < newSize) {
          newCapacity <<= 1;
        }
        this.resize(newCapacity);
      }
      let iRear = this[_.iFront] + this[_.size];
      for (let i = 0, n = values.length; i ^ n; i++) {
        this[_.array][this[_.wrapIndex](iRear + i)] = values[i];
      }
      this[_.size] = newSize;
    }
    CircularQueue.prototype.dequeue = function (this) {
      let value = this[_.array][this[_.iFront]];
      delete this[_.array][this[_.iFront]];
      this[_.iFront] = this[_.wrapIndex](this[_.iFront] + 1);
      let halfCapacity = this[_.capacity] >> 1;
      if (--this[_.size] < halfCapacity) {
        this.resize(halfCapacity);
      }
      return value;
    };
    CircularQueue.prototype.resize = function (this, capacity) {
      let didResize: T.Bool = false;
      if (capacity < this[_.size]) {
      } else {
        didResize = true;
        if (this[_.capacity] < capacity) {
          this[_.array].length = capacity;
          let countMove = this[_.wrapIndex](this[_.iFront] + this[_.size]);
          arrayMove(this[_.array], 0, this[_.array], this[_.capacity], countMove);
        } else {
          let newArray: TValue[] = [];
          newArray.length = capacity;
          arrayMove(this[_.array], this[_.iFront], newArray, 0, this[_.size]);
          this[_.iFront] = 0;
          this[_.array] = newArray;
        }
        this[_.capacity] = capacity;
      }
      return didResize;
    };
    CircularQueue.prototype.size = function (this) {
      return this[_.size];
    };
    CircularQueue.prototype.isEmpty = function (this) {
      return this[_.size] == 0;
    };
    CircularQueue.prototype.CircularQueue = function (this, name) {
      return this[_[name]];
    };
    return CircularQueue;
  })();
  let wrapIndex: CircularQueue.Static[CircularQueueSymbols['wrapIndex']];
  wrapIndex = capacity => index => (
    index % capacity
  );
  /*wrapIndex = capacity => index => {
    let mask = capacity - 1;
    return index & mask;
  };*/
  let arrayMove: <T>(from: T[], iFrom: T.Int, to: T[], iTo: T.Int, count: T.Int) => void;
  arrayMove = (from, iFrom, to, iTo, count) => {
    let wrapFrom = wrapIndex(from.length);
    let wrapTo = wrapIndex(to.length);
    for (let i = 0; i ^ count; i++) {
      to[wrapTo(iTo + i)] = from[wrapFrom(iFrom + i)];
      delete from[wrapFrom(iFrom + i)];
    }
  };
  return P.Object.assign(CircularQueue, {
    [_.wrapIndex]: wrapIndex,
  });
})();
let CircularQueueAlias = CircularQueue;

export {CircularQueue, CircularQueueSymbols}