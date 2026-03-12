import * as T from 'lib/type'
import {$placeholder} from 'lib/common'

//type InferredType = string | number | boolean | object | undefined | null;

let $inferHasKey: (
  <A>(obj: A) => 
  <K extends A extends any ? keyof A : never>(key: K) => 
  <B, C>(
    onMatch: (obj: A extends any ? (K extends keyof A ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (K extends keyof A ? never : A) : never) => C,
  ) =>
  B | C
);
$inferHasKey = obj => key => (onMatch, onNotMatch) => (
  typeof obj[key] !== 'undefined' ?
  onMatch($placeholder(obj)) :
  onNotMatch($placeholder(obj))
);

let $inferHasValue: (
  <A>(obj: A) => 
  <K extends keyof A, V extends A[K]>(key: K, value: V) =>
  <B, C>(
    onMatch: (obj: A extends any ? (V extends A[K] ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (V extends A[K] ? never : A) : never) => C,
  ) =>
  B | C
);
$inferHasValue = obj => (key, value) => (onMatch, onNotMatch) => (
  obj[key] === value ?
  onMatch($placeholder(obj)) :
  onNotMatch($placeholder(obj))
);

let $inferHasValues: (
  <A>(obj: A) => 
  <K extends keyof A, Vs extends A[K][]>(key: K, ...values: Vs) =>
  <B, C>(
    onMatch: (obj: A extends any ? (A[K] extends Vs[T.Int] ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (A[K] extends Vs[T.Int] ? never : A) : never) => C,
  ) =>
  B | C
);
$inferHasValues = obj => (key, ...values) => (onMatch, onNotMatch) => (
  values.some(value => obj[key] === value) ?
  onMatch($placeholder(obj)) :
  onNotMatch($placeholder(obj))
);

interface TypeGuard<TType = T.Any> {
  (target: T.Any): target is TType;
}
declare namespace TypeGuard {
  type TType<TTypeGuard> = TTypeGuard extends TypeGuard<infer TType> ? TType : never;
}
let $inferHasType: (
  <A>(obj: A) => 
  <K extends keyof A, G extends TypeGuard<A[K]>>(key: K, guard: G) =>
  <B, C>(
    onMatch: (obj: A extends any ? (TypeGuard.TType<G> extends A[K] ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (TypeGuard.TType<G> extends A[K] ? never : A) : never) => C,
  ) =>
  B | C
);
$inferHasType = obj => (key, guard) => (onMatch, onNotMatch) => (
  guard(obj[key]) ?
  onMatch($placeholder(obj)) :
  onNotMatch($placeholder(obj))
);

let $ifHasKey = $inferHasKey;
let $ifHasValue = $inferHasValue;
let $ifHasValues = $inferHasValues;
let $ifHasType = $inferHasType;
let $infer = $inferHasKey;

export {
  $inferHasKey,
  $inferHasValue,
  $inferHasValues,
  $inferHasType,
  $infer,
  $ifHasKey,
  $ifHasValue,
  $ifHasValues,
  $ifHasType,
}