import {define} from '@packages/core/common'
import * as V from '@packages/core/validator'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'

let insertionSort: <T>(as: T[], less: StrictWeakOrdering<T>, iBegin?: V.Int, iEnd?: V.Int) => void = (
  define(f => (as, less, iBegin = 0, iEnd = as.length, insertionSort = f()) => {
		for (let i = iBegin; i < iEnd; i++) {
			let a = as[i];
			let j = i - 1;
			for (; !(j < iBegin) && less(a, as[j]); j--) {
				as[j + 1] = as[j];
			}
			as[j + 1] = a;
		}
	})
);

export {insertionSort}