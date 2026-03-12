import {define} from '@packages/core/common'
import * as V from '@packages/core/validator'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {RandomAccessIterator, OutputIterator} from 'lib/Common/Iterator'
import {Vector} from 'lib/DataStructure/Vector'

declare namespace MergeSort {
  namespace Iterator {
    interface Class<TValue> extends RandomAccessIterator.Class<TValue>, OutputIterator.Class<TValue> {}
    interface Template<TValue, TIterator extends Iterator.Class<TValue>> 
    extends RandomAccessIterator.Template<TValue, TIterator>, OutputIterator.Template<TValue, TIterator>
    {}

    type Value<TIterator> = TIterator extends Iterator<infer TValue> ? TValue : never;
  }
  interface Iterator<TValue = any> extends Iterator.Class<TValue>, Iterator.Template<TValue, Iterator<TValue>> {}
}
interface MergeSort {
  <TValue>(itBegin: MergeSort.Iterator<TValue>, itEnd: MergeSort.Iterator<TValue>, less: StrictWeakOrdering<TValue>): void;
}
let mergeSort: MergeSort;
mergeSort = (itBegin, itEnd, less) => {
  type TValue = MergeSort.Iterator.Value<typeof itBegin>;
  let mergeSort: (itBegin: MergeSort.Iterator<TValue>, itEnd: MergeSort.Iterator<TValue>, less: StrictWeakOrdering<TValue>) => Vector<TValue>; 
  mergeSort = define(define => (itBegin, itEnd, less, mergeSort = define()) => {
    let distance: V.Int;
    if ((distance = itBegin.distance(itEnd)) < 2) {
      return new (Vector([itBegin.read()]));
    }
    let itMiddle = itBegin.advance(distance >> 1);
    let lVector = mergeSort(itBegin, itMiddle, less);
    let rVector = mergeSort(itMiddle, itEnd, less);
    return mergeSortedHalves(lVector, rVector, less);
  });
  let sortedVector = mergeSort(itBegin, itEnd, less);
  sortedVector.forEach(value => {
    itBegin = itBegin.write(value).next();
  });
};

let mergeSortedHalves: <T>(lVector: Vector<T>, rVector: Vector<T>, less: StrictWeakOrdering<T>) => [sortedVector: Vector<T>][0];
mergeSortedHalves = define(define => (lVector, rVector, less, mergeSortedHalves = define()) => {
  type T = (typeof lVector)[number];
  let newVector = new (Vector<T>());
  let i = 0, j = 0;
  let l: T, r: T;
  while (i ^ lVector.length && j ^ rVector.length) {
    if (less(l = lVector[i], r = rVector[j])) {
      newVector.push(l);
      i++;
    } else {
      newVector.push(r);
      j++;
    }
  }
  while (i ^ lVector.length) {
    newVector.push(lVector[i++]);
  }
  while (j ^ rVector.length) {
    newVector.push(rVector[j++]);
  }
  return newVector;
});

export {MergeSort, mergeSort}