import {Tuple} from 'lib/DataStructure/Tuple'
import * as V from '@packages/core/validator'

let tuple0 = new (Tuple<V.Int>()(1, 5, 11, 20));
let tuple1 = tuple0.map(v => [v * 2]);

console.log({tuple0: tuple0.array, tuple1: tuple1.array});