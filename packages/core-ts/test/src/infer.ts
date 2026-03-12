import {
  $infer,
  $inferHasValue,
  $ifHasType,
} from 'lib'

type A = {a: 1, b: true} | {a: 2, c: 111} | {a: 3, s: '', c: 'ki'} | {a: 2, c: 112};
let a: A = 1 as any;
let e0 = $infer(a)('c');
let e1 = $infer(a)('b');
let e2 = $inferHasValue(a)('a', 2);
let e3 = $ifHasType(a)('a', (a: any): a is 1 => a == 1)