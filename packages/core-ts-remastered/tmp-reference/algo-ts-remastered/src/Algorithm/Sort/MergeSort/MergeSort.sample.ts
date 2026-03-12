import {define} from '@packages/core/common'
import * as V from '@packages/core/validator'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {Vector} from 'lib/DataStructure/Vector'

let mergeSort: <T>(array: T[], less: StrictWeakOrdering<T>, iBegin?: V.Int, iEnd?: V.Int) => [newArray: T[]][0];
mergeSort = (array, less, iBegin, iEnd) => {
  let mergeSort: <T>(vector: Vector<T>, less: StrictWeakOrdering<T>, iBegin?: V.Int, iEnd?: V.Int) => [newVector: Vector<T>][0];
  mergeSort = define(define => (vector, less, iBegin = 0, iEnd = vector.length, mergeSort = define()) => {
    if (iEnd - iBegin < 2) {
      return new (Vector([vector[iBegin]]));
    }
    let iMiddle = (iBegin + iEnd) >> 1;
    let lVector = mergeSort(vector, less, iBegin, iMiddle);
    let rVector = mergeSort(vector, less, iMiddle, iEnd);
    return mergeSortedHalves(lVector, rVector, less);
  });
  return mergeSort(new (Vector(array)), less, iBegin, iEnd).array;
};

let mergeSortedHalves: <T>(lVector: Vector<T>, rVector: Vector<T>, less: StrictWeakOrdering<T>) => [vectorMerged: Vector<T>][0];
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

export {mergeSort}