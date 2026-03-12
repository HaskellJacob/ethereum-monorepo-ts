import {Class} from 'lib/Common/Class'
import {define, apply, apply_} from '@packages/core/common'
import {trampoline, trampoline_, Trampoline} from '@packages/core/common/trampoline'
import * as T from 'lib/Common/Type'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'

const SymbolTValue = Symbol('TValue');
const SymbolIterator = Symbol('Iterator');
const SymbolInputIterator = Symbol('InputIterator');
const SymbolForwardIterator = Symbol('ForwardIterator');
const SymbolBidirectionalIterator = Symbol('BidirectionalIterator');
const SymbolRandomAccessIterator = Symbol('RandomAccessIterator');
const SymbolPartitionIterator = Symbol('PartitionIterator');
const SymbolOutputIterator = Symbol('OutputIterator');
const SymbolMutableIterator = Symbol('MutableIterator');
const SymbolConstantIterator = Symbol('ConstantIterator');

declare namespace Iterator {
  interface Class {
    [SymbolIterator]: undefined;
  }
  interface Template<TIterator extends Iterator.Class> extends Iterator.Class {
    next: (this: TIterator) => TIterator;
		equal: (this: TIterator, another: TIterator) => T.Bool;
		notEqual: (this: TIterator, another: TIterator) => T.Bool;
  }
}
interface Iterator extends Iterator.Template<Iterator> {}
let Iterator = (
  (function () {
    let Iterator = Class.create(function (this: Iterator) {});
    Iterator.prototype.equal = function (this, another) {
      return !this.notEqual(another);
    };
    Iterator.prototype.notEqual = function (this, another) {
      return !this.equal(another);
    };
    return Iterator;
  })()
);

/**
 * InputIterator guarantees validity for single pass algorithms.
 * Once InputIterator has been incremented, all copies of its previous value may be invalidated.
 */
declare namespace InputIterator {
  interface Class<TValue> extends Iterator.Class {
    [SymbolInputIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends InputIterator.Class<TValue>> 
  extends InputIterator.Class<TValue>, Iterator.Template<TIterator> {
    read: (this: TIterator) => TValue;
  }
}
interface InputIterator<TValue> extends InputIterator.Template<TValue, InputIterator<TValue>> {}

/**
 * Unlike InputIterator, ForwardIterator can be used in multipass algorithms.
 */
declare namespace ForwardIterator {
  interface Class<TValue> extends InputIterator.Class<TValue> {
    [SymbolForwardIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends ForwardIterator.Class<TValue>> 
  extends ForwardIterator.Class<TValue>, InputIterator.Template<TValue, TIterator> {}
}
interface ForwardIterator<TValue> extends ForwardIterator.Template<TValue, ForwardIterator<TValue>> {}

declare namespace BidirectionalIterator {
  interface Class<TValue> extends ForwardIterator.Class<TValue> {
    [SymbolBidirectionalIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends BidirectionalIterator.Class<TValue>> 
  extends BidirectionalIterator.Class<TValue>, ForwardIterator.Template<TValue, TIterator> {
    prev: (this: TIterator) => TIterator;
  }
}
interface BidirectionalIterator<TValue> extends BidirectionalIterator.Template<TValue, BidirectionalIterator<TValue>> {}

declare namespace RandomAccessIterator {
  interface Class<TValue> extends BidirectionalIterator.Class<TValue> {
    [SymbolRandomAccessIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends RandomAccessIterator.Class<TValue>> 
  extends RandomAccessIterator.Class<TValue>, BidirectionalIterator.Template<TValue, TIterator> {
    advance: (this: TIterator, step: T.Int) => TIterator;
		less: (this: TIterator, another: TIterator) => T.Bool;
		distance: (this: TIterator, to: TIterator) => T.Int;
		index: (this: TIterator) => T.Int;
  }
}
interface RandomAccessIterator<TValue> extends RandomAccessIterator.Template<TValue, RandomAccessIterator<TValue>> {}

declare namespace PartitionIterator {
  interface Class<TValue> extends ForwardIterator.Class<TValue> {
    [SymbolPartitionIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends PartitionIterator.Class<TValue>> 
  extends PartitionIterator.Class<TValue>, ForwardIterator.Template<TValue, TIterator> {
    middle: (this: TIterator, end: TIterator) => [middle: TIterator][0];
  }
}
interface PartitionIterator<TValue> extends PartitionIterator.Template<TValue, PartitionIterator<TValue>> {}

declare namespace OutputIterator {
  interface Class<TValue> extends Iterator.Class {
    [SymbolOutputIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends OutputIterator.Class<TValue>> 
  extends OutputIterator.Class<TValue>, Iterator.Template<TIterator> {
    write: (this: TIterator, value: TValue) => [newThis: TIterator][0];
  }
}
interface OutputIterator<TValue> extends OutputIterator.Template<TValue, OutputIterator<TValue>> {}

declare namespace MutableIterator {
  interface Class<TValue> extends ForwardIterator.Class<TValue>, OutputIterator.Class<TValue> {
    [SymbolMutableIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends MutableIterator.Class<TValue>> 
  extends MutableIterator.Class<TValue>, ForwardIterator.Template<TValue, TIterator>, OutputIterator.Template<TValue, TIterator> {}
}
interface MutableIterator<TValue> extends MutableIterator.Template<TValue, MutableIterator<TValue>> {}

declare namespace ConstantIterator {
  interface Class<TValue> extends InputIterator.Class<TValue> {
    [SymbolConstantIterator]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TIterator extends ConstantIterator.Class<TValue>> 
  extends ConstantIterator.Class<TValue>, InputIterator.Template<TValue, TIterator> {}
}
interface ConstantIterator<TValue> extends ConstantIterator.Template<TValue, ConstantIterator<TValue>> {}

export {
  Iterator,
  InputIterator,
  ForwardIterator,
  BidirectionalIterator,
  RandomAccessIterator,
  PartitionIterator,
  OutputIterator,
  MutableIterator,
  ConstantIterator,
}