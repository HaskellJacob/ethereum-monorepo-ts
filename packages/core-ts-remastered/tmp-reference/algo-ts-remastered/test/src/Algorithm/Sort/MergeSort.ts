import {mergeSort} from 'lib/Algorithm/Sort/MergeSort/MergeSort'
import {ArrayIterator} from 'lib/Common/Iterator/ArrayIterator'

let array = [1, 100, 22, 200, 30, 2];
mergeSort(new (ArrayIterator(array))(0), new (ArrayIterator(array))(array.length), (a, b) => a < b);
console.log(array);