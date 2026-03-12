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
  $create,
  $tryCatch,
} from 'lib/common'
import {$trampoline} from 'lib/trampoline'
import {Array} from 'lib/primitive/ArrayProxy'
import {$Fluent_1, $Fluent_1_Mixin} from 'lib/primitive/Fluent/impl'

interface CircularQueueSymbols {
  readonly CircularQueue: unique symbol;
  readonly T0: unique symbol;
  readonly array: unique symbol;
  readonly capacity: unique symbol;
  readonly size: unique symbol;
  readonly iFront: unique symbol;
  readonly wrapIndex: unique symbol;
}
const CircularQueueSymbols = {
  CircularQueue: Symbol('CircularQueue T0'),
  T0: Symbol('T0'),
  array: Symbol('CircularQueue.array'),
  capacity: Symbol('CircularQueue.capacity'),
  size: Symbol('CircularQueue.size'),
  iFront: Symbol('CircularQueue.iFront'),
  wrapIndex: Symbol('CircularQueue.wrapIndex'),
} as CircularQueueSymbols;
let _ = CircularQueueSymbols;

declare module 'lib/data-structure/CircularQueue/impl' {
  namespace CircularQueue  {
    interface KindToHKT<T0> {
      'CircularQueue': CircularQueue<T0>;
      'CircularQueue T0': CircularQueue<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'CircularQueue': CircularQueue<T0>;
      'CircularQueue T0': CircularQueue<T0>;
    }
  }
}
declare namespace CircularQueue {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<CircularQueue extends CircularQueue.Kind, T0> = KindToHKT<T0>[CircularQueue];

  interface Template<
    CircularQueue extends CircularQueue.Kind,
    T0
  > {
    [_.CircularQueue]: true;
    [_.T0]: T0;
    [_.array]: Array<T0>;
    [_.capacity]: T.Int;
    [_.size]: T.Int;
    [_.iFront]: T.Int;
    [_.wrapIndex]: (i: T.Int) => [iWrapped: T.Int][0];
    CircularQueue: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<CircularQueue, T0>[(typeof _)[TPrivateKey]];
    enqueue: (value: T0) => void;
    enqueueSome: (...values: T0[]) => void;
    dequeue: () => [value: T0][0];
    resize: (capacity: T.Int) => [didResize: T.Bool][0];
    size: () => T.Int;
    isEmpty: () => T.Bool;
  }

  namespace Super {
    interface Template<
      CircularQueue extends CircularQueue.Kind, 
      T0
    > {
      capacity: () => T.Int;
      newCircularQueue: <T0>(capacity?: T.Int) => HKT<CircularQueue, T0>; 
    }
  }

  namespace Sub {
    interface Template<
      CircularQueue extends CircularQueue.Kind, 
      T0
    >
    extends
    CircularQueue.Super.Template<CircularQueue, T0>,
    CircularQueue.Template<CircularQueue, T0> {
    }
  }

  interface Static {
    Super: <CircularQueue extends CircularQueue.Kind, T0>() => $Class<CircularQueue.Super.Template<CircularQueue, T0>, [capacity?: T.Int]>;
  }
}
let CircularQueue = (function () {
  let CircularQueue = (
    <T0>(): $Class<CircularQueue<T0>, [capacity?: T.Int]> =>
    $applyL(CircularQueueSuper<'CircularQueue', T0>())
    ($applyR(_ => $Fluent_1_Mixin<'CircularQueue', T0>()(_)))
    ($applyR(_ => CircularQueueMixin<'CircularQueue', T0>()(_)))
    (_ => _)
  );
  let CircularQueueSuper = (
    <CircularQueue extends CircularQueue.Kind, T0>(): $Class<CircularQueue.Super.Template<CircularQueue, T0>, [capacity?: T.Int]> =>
    $applyL(new $Class<CircularQueue.Super.Template<CircularQueue, T0>, [capacity?: T.Int]>(
      function (this, capacity = 1e2) {
        this[_.capacity] = capacity;
      }
    ))
    ($applyR(CircularQueueSuper => {
      CircularQueueSuper.prototype.capacity = function (this: HKT<CircularQueue, T0>) {
        return this[_.capacity];
      };
      CircularQueueSuper.prototype.newCircularQueue = <T0>(capacity?: T.Int) => (
        new (CircularQueue<T0>())(capacity)
      );
      return CircularQueueSuper;
    }))
    (_ => _)
  );
  return TP.Object.assign(CircularQueue, $create<CircularQueue.Static>({
    Super: CircularQueueSuper,
  }));
})();
interface CircularQueue<T0>
extends
$Fluent_1.Sub.Template<'CircularQueue', T0>,
CircularQueue.Sub.Template<'CircularQueue', T0> {
}

let CircularQueueMixin = (
  <CircularQueue extends CircularQueue.Kind, T0>() =>
  new $Mixin<CircularQueue.Template<CircularQueue, T0>, CircularQueue.Super.Template<CircularQueue, T0>>(
    new $Class(function (this) {
      this[_.CircularQueue] = true;
      (this[_.array] = new Array()).length = (this[_.capacity] = this.capacity());
      this[_.size] = 0;
      this[_.iFront] = 0;
    }),
    CircularQueue => {
      CircularQueue.prototype[_.wrapIndex] = function (this: $CircularQueue<T0>, i) {
        return wrapIndex(this[_.capacity])(i);
      };
      CircularQueue.prototype.enqueue = function (this: $CircularQueue<T0>, value) {
        if (this[_.capacity] < this[_.size] + 1) {
          this.resize(this[_.capacity] << 1);
        }
        this[_.array][this[_.wrapIndex](this[_.iFront] + this[_.size])] = value;
        this[_.size]++;
      };
      CircularQueue.prototype.enqueueSome = function (this: $CircularQueue<T0>, ...values) {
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
      CircularQueue.prototype.dequeue = function (this: $CircularQueue<T0>) {
        let value = this[_.array][this[_.iFront]];
        this[_.array].deleteAt(this[_.iFront]);
        this[_.iFront] = this[_.wrapIndex](this[_.iFront] + 1);
        let halfCapacity = this[_.capacity] >> 1;
        if (--this[_.size] < halfCapacity) {
          this.resize(halfCapacity);
        }
        return value;
      };
      CircularQueue.prototype.resize = function (this: $CircularQueue<T0>, capacity) {
        let didResize: T.Bool = false;
        if (capacity < this[_.size]) {
        } else {
          didResize = true;
          if (this[_.capacity] < capacity) {
            this[_.array].length = capacity;
            let countMove = this[_.wrapIndex](this[_.iFront] + this[_.size]);
            arrayMove(this[_.array].array(), 0, this[_.array].array(), this[_.capacity], countMove);
          } else {
            let newArray: T0[] = [];
            newArray.length = capacity;
            arrayMove(this[_.array].array(), this[_.iFront], newArray, 0, this[_.size]);
            this[_.iFront] = 0;
            this[_.array] = new Array(newArray);
          }
          this[_.capacity] = capacity;
        }
        return didResize;
      };
      CircularQueue.prototype.size = function (this: $CircularQueue<T0>) {
        return this[_.size];
      };
      CircularQueue.prototype.isEmpty = function (this: $CircularQueue<T0>) {
        return this[_.size] == 0;
      };
      CircularQueue.prototype.CircularQueue = function (this: $CircularQueue<T0>, key) {
        return this[_[key]];
      };
      return CircularQueue;
    }
  )
);

import $CircularQueue = CircularQueue;
import HKT = CircularQueue.HKT;
export {CircularQueue, CircularQueueMixin, CircularQueueSymbols}

let wrapIndex: (capacity: T.Int) => (i: T.Int) => [iWrapped: T.Int][0];;
wrapIndex = capacity => index => (
  index % capacity
);
let arrayMove: <T>(from: T[], iFrom: T.Int, to: T[], iTo: T.Int, count: T.Int) => void;
arrayMove = (from, iFrom, to, iTo, count) => {
  let wrapFrom = wrapIndex(from.length);
  let wrapTo = wrapIndex(to.length);
  for (let i = 0; i ^ count; i++) {
    to[wrapTo(iTo + i)] = from[wrapFrom(iFrom + i)];
    delete from[wrapFrom(iFrom + i)];
  }
};