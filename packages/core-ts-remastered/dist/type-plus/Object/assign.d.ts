import * as T from '@jacob-haskell-curry/core/type';
declare function assign<A extends T.Object, BS extends T.Object[]>(a: A, ...bs: BS): A & T.Any.IntersectUnion<BS[number]>;
export { assign };
export default assign;
