import * as T from 'lib/type'
import * as $ from 'lib/common'

let ifHasKey: (
  <A>(obj: A) => 
  <K extends A extends any ? keyof A : never>(key: K) => 
  <B, C>(
    onMatch: (obj: A extends any ? (K extends keyof A ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (K extends keyof A ? never : A) : never) => C,
  ) =>
  B | C
);
ifHasKey = obj => key => (onMatch, onNotMatch) => (
  typeof obj[key] !== 'undefined' ?
  onMatch($.placeholder(obj)) :
  onNotMatch($.placeholder(obj))
);

let ifHasValue: (
  <A>(obj: A) => 
  <K extends keyof A, V extends A[K]>(key: K, value: V) =>
  <B, C>(
    onMatch: (obj: A extends any ? (V extends A[K] ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (V extends A[K] ? never : A) : never) => C,
  ) =>
  B | C
);
ifHasValue = obj => (key, value) => (onMatch, onNotMatch) => (
  obj[key] === value ?
  onMatch($.placeholder(obj)) :
  onNotMatch($.placeholder(obj))
);

let ifHasValues: (
  <A>(obj: A) => 
  <K extends keyof A, Vs extends A[K][]>(key: K, ...values: Vs) =>
  <B, C>(
    onMatch: (obj: A extends any ? (A[K] extends Vs[T.Int] ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (A[K] extends Vs[T.Int] ? never : A) : never) => C,
  ) =>
  B | C
);
ifHasValues = obj => (key, ...values) => (onMatch, onNotMatch) => (
  values.some(value => obj[key] === value) ?
  onMatch($.placeholder(obj)) :
  onNotMatch($.placeholder(obj))
);

interface TypeGuard<TType = T.Any> {
  (target: T.Any): target is TType;
}
declare namespace TypeGuard {
  type TType<TTypeGuard> = TTypeGuard extends TypeGuard<infer TType> ? TType : never;
}
let ifHasType: (
  <A>(obj: A) => 
  <K extends keyof A, G extends TypeGuard<A[K]>>(key: K, guard: G) =>
  <B, C>(
    onMatch: (obj: A extends any ? (TypeGuard.TType<G> extends A[K] ? A : never) : never) => B,
    onNotMatch: (obj: A extends any ? (TypeGuard.TType<G> extends A[K] ? never : A) : never) => C,
  ) =>
  B | C
);
ifHasType = obj => (key, guard) => (onMatch, onNotMatch) => (
  guard(obj[key]) ?
  onMatch($.placeholder(obj)) :
  onNotMatch($.placeholder(obj))
);

export {
  ifHasKey,
  ifHasValue,
  ifHasValues,
  ifHasType,
}