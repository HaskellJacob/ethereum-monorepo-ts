import {define} from '@packages/core/common'
import * as V from '@packages/core/validator'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {BidirectionalIterator, MutableIterator} from 'lib/Common/Iterator'

declare namespace InsertionSort {
  namespace Iterator {
    interface Class<TValue> extends BidirectionalIterator.Class<TValue>, MutableIterator.Class<TValue> {}
    interface Template<TValue, TIterator extends Iterator.Class<TValue>> 
    extends BidirectionalIterator.Template<TValue, TIterator>, MutableIterator.Template<TValue, TIterator>
    {}

    type Value<TIterator> = TIterator extends Iterator<infer TValue> ? TValue : never;
  }
  interface Iterator<TValue = any> extends Iterator.Class<TValue>, Iterator.Template<TValue, Iterator<TValue>> {}
}
interface InsertionSort {
  //<TIterator extends InsertionSort.Iterator>(itBegin: TIterator, itEnd: TIterator, less: StrictWeakOrdering<InsertionSort.Iterator.Value<TIterator>>): void;
  <TValue>(itBegin: InsertionSort.Iterator<TValue>, itEnd: InsertionSort.Iterator<TValue>, less: StrictWeakOrdering<TValue>): void;
}
let insertionSort: InsertionSort = (
  define(f => (itBegin, itEnd, less, insertionSort = f()) => {
    let itEnd0 = itBegin.prev();
		for (let it = itBegin; it.notEqual(itEnd); it = it.next()) {
			let value = it.read();
			let itPrev = it.prev();
			for (; itPrev.notEqual(itEnd0) && less(value, itPrev.read()); itPrev = itPrev.prev()) {
				let value = itPrev.read();
				itPrev.next().write(value);
			}
			itPrev.next().write(value);
		}
	})
);

export {InsertionSort, insertionSort}