import * as T from 'lib/type';
declare let $inferHasKey: (<A>(obj: A) => <K extends A extends any ? keyof A : never>(key: K) => <B, C>(onMatch: (obj: A extends any ? (K extends keyof A ? A : never) : never) => B, onNotMatch: (obj: A extends any ? (K extends keyof A ? never : A) : never) => C) => B | C);
declare let $inferHasValue: (<A>(obj: A) => <K extends keyof A, V extends A[K]>(key: K, value: V) => <B, C>(onMatch: (obj: A extends any ? (V extends A[K] ? A : never) : never) => B, onNotMatch: (obj: A extends any ? (V extends A[K] ? never : A) : never) => C) => B | C);
declare let $inferHasValues: (<A>(obj: A) => <K extends keyof A, Vs extends A[K][]>(key: K, ...values: Vs) => <B, C>(onMatch: (obj: A extends any ? (A[K] extends Vs[T.Int] ? A : never) : never) => B, onNotMatch: (obj: A extends any ? (A[K] extends Vs[T.Int] ? never : A) : never) => C) => B | C);
interface TypeGuard<TType = T.Any> {
    (target: T.Any): target is TType;
}
declare namespace TypeGuard {
    type TType<TTypeGuard> = TTypeGuard extends TypeGuard<infer TType> ? TType : never;
}
declare let $inferHasType: (<A>(obj: A) => <K extends keyof A, G extends TypeGuard<A[K]>>(key: K, guard: G) => <B, C>(onMatch: (obj: A extends any ? (TypeGuard.TType<G> extends A[K] ? A : never) : never) => B, onNotMatch: (obj: A extends any ? (TypeGuard.TType<G> extends A[K] ? never : A) : never) => C) => B | C);
declare let $ifHasKey: <A>(obj: A) => <K extends A extends any ? keyof A : never>(key: K) => <B, C>(onMatch: (obj: A extends any ? K extends keyof A ? A : never : never) => B, onNotMatch: (obj: A extends any ? K extends keyof A ? never : A : never) => C) => B | C;
declare let $ifHasValue: <A>(obj: A) => <K extends keyof A, V extends A[K]>(key: K, value: V) => <B, C>(onMatch: (obj: A extends any ? V extends A[K] ? A : never : never) => B, onNotMatch: (obj: A extends any ? V extends A[K] ? never : A : never) => C) => B | C;
declare let $ifHasValues: <A>(obj: A) => <K extends keyof A, Vs extends A[K][]>(key: K, ...values: Vs) => <B, C>(onMatch: (obj: A extends any ? A[K] extends Vs[T.Int] ? A : never : never) => B, onNotMatch: (obj: A extends any ? A[K] extends Vs[T.Int] ? never : A : never) => C) => B | C;
declare let $ifHasType: <A>(obj: A) => <K extends keyof A, G extends TypeGuard<A[K]>>(key: K, guard: G) => <B, C>(onMatch: (obj: A extends any ? TypeGuard.TType<G> extends A[K] ? A : never : never) => B, onNotMatch: (obj: A extends any ? TypeGuard.TType<G> extends A[K] ? never : A : never) => C) => B | C;
declare let $infer: <A>(obj: A) => <K extends A extends any ? keyof A : never>(key: K) => <B, C>(onMatch: (obj: A extends any ? K extends keyof A ? A : never : never) => B, onNotMatch: (obj: A extends any ? K extends keyof A ? never : A : never) => C) => B | C;
export { $inferHasKey, $inferHasValue, $inferHasValues, $inferHasType, $infer, $ifHasKey, $ifHasValue, $ifHasValues, $ifHasType, };
