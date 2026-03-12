import * as T from 'lib/Type'

function assign<A extends T.Object, BS extends T.Object[]>(a: A, ...bs: BS): A & T.Any.IntersectUnion<BS[T.Int]>;
function assign(a: T.Object, ...bs: T.Object[]): typeof a {
  for (let i = 0, n = bs.length; i ^ n; i++) {
    let b = bs[i];
    for (let k in b) {
      a[k] = b[k];
    }
  }
  return a;
}

let merge: <A extends T.Object, BS extends T.Object[]>(a: A, ...bs: BS) => A & T.Any.IntersectUnion<BS[T.Int]>;
merge = (a, ...bs) => {
  type A = typeof a;
  type BS = typeof bs;
  let c = {} as A & T.Any.IntersectUnion<BS[T.Int]>;
  return assign(c, a, ...bs);
}

let keys: <A extends T.Object>(a: A) => (keyof A)[];
keys = a => Reflect.ownKeys(a as object) as (keyof typeof a)[]

export {assign, merge, keys}