import {insertionSort} from 'lib/Algorithm/Sort/InsertionSort'
import {Iterator, BidirectionalIterator, MutableIterator} from 'lib/Common/Iterator'
import {Class} from '@packages/core/common/Class'
import {Fn} from 'lib/Common/Fn'
import * as V from '@packages/core/validator'

declare namespace ArrayIterator {
  interface Class<TValue> 
  extends 
  BidirectionalIterator.Class<TValue>, MutableIterator.Class<TValue> 
  {}
  interface Template<TValue, TIterator extends ArrayIterator.Class<TValue>> 
  extends 
  ArrayIterator.Class<TValue>,
  BidirectionalIterator.Template<TValue, TIterator>, MutableIterator.Template<TValue, TIterator>
  {}

  type Value<TIterator> = TIterator extends ArrayIterator<infer TValue> ? TValue : never;
}
interface ArrayIterator<TValue = any> extends ArrayIterator.Template<TValue, ArrayIterator<TValue>> {
  array: TValue[];
  index: V.Int;
}
let ArrayIterator = <TValue>(array: TValue[] = []) => (
  (function () {
    let ArrayIterator = Class.extend(Iterator)(
      Class.create(function (this: ArrayIterator<TValue>, index: V.Int, newArray?: TValue[]) {
        (new (Fn(Iterator))).apply(this, []);
        this.array = newArray || array;
        this.index = index;
      })
    );
    ArrayIterator.prototype.equal = function (this, another) {
      return this.array === another.array && this.index == another.index;
    };
    ArrayIterator.prototype.next = function (this) {
      return new ArrayIterator(this.index + 1);
    };
    ArrayIterator.prototype.prev = function (this) {
      return new ArrayIterator(this.index - 1);
    };
    ArrayIterator.prototype.read = function (this) {
      return this.array[this.index];
    };
    ArrayIterator.prototype.write = function (this, value) {
      this.array[this.index] = value;
      return this;
    };
    return ArrayIterator;
  })()
);

let array = [33, 1, 100, 22, 101];
insertionSort(new (ArrayIterator(array))(0), new (ArrayIterator(array))(array.length), (a, b) => a < b);
console.log(array);