import * as T from 'lib/Type';
declare function assign<A extends T.Object, BS extends T.Object[]>(a: A, ...bs: BS): A & T.Any.IntersectUnion<BS[T.Int]>;
declare let merge: <A extends T.Object, BS extends T.Object[]>(a: A, ...bs: BS) => A & T.Any.IntersectUnion<BS[T.Int]>;
declare let keys: <A extends T.Object>(a: A) => (keyof A)[];
export { assign, merge, keys };
