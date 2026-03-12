import {Iterator, RandomAccessIterator, MutableIterator} from 'lib/Common/Iterator'
import {Class} from 'lib/Common/Class'
import {Fn} from 'lib/Common/Fn'
import * as T from 'lib/Common/Type'

declare namespace ArrayIterator {
  interface Class<TValue> 
  extends 
  RandomAccessIterator.Class<TValue>, MutableIterator.Class<TValue> 
  {}
  interface Template<TValue, TIterator extends ArrayIterator.Class<TValue>> 
  extends 
  ArrayIterator.Class<TValue>,
  RandomAccessIterator.Template<TValue, TIterator>, MutableIterator.Template<TValue, TIterator>
  {}

  type Value<TIterator> = TIterator extends ArrayIterator<infer TValue> ? TValue : never;
}
interface ArrayIterator<TValue = any> extends ArrayIterator.Template<TValue, ArrayIterator<TValue>> {
  array: TValue[];
  i: T.Int;
}
let ArrayIterator = <TValue>(array: TValue[] = []) => (
  (function () {
    let ArrayIterator = Class.extend_({Iterator})(_ => (
      Class.create(function (this: ArrayIterator<TValue>, index: T.Int, newArray?: TValue[]) {
        (new (Fn(_.Iterator))).apply(this, []);
        this.array = newArray || array;
        this.i = index;
      })
    ));
    ArrayIterator.prototype.equal = function (this, another) {
      return this.array === another.array && this.index == another.index;
    };
    ArrayIterator.prototype.next = function (this) {
      return new ArrayIterator(this.i + 1);
    };
    ArrayIterator.prototype.prev = function (this) {
      return new ArrayIterator(this.i - 1);
    };
    ArrayIterator.prototype.read = function (this) {
      return this.array[this.i];
    };
    ArrayIterator.prototype.write = function (this, value) {
      this.array[this.i] = value;
      return this;
    };
    ArrayIterator.prototype.advance = function (this, step) {
      return new ArrayIterator(this.i + step);
    };
    ArrayIterator.prototype.less = function (this, another) {
      if (this.array !== another.array) {
        throw new Error(`Iterators should point to the same array.`);
      }
      return this.i < another.i;
    };
    ArrayIterator.prototype.distance = function (this, another) {
      if (this.array !== another.array) {
        throw new Error(`Iterators should point to the same array.`);
      }
      return another.i - this.i;
    };
    ArrayIterator.prototype.index = function (this) {
      return this.i;
    };
    return ArrayIterator;
  })()
);

export {ArrayIterator}