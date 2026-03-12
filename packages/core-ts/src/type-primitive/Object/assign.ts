import * as T from 'lib/type'
import {keys} from 'lib/type-primitive/Object/keys'

function assign<A extends T.Object, BS extends T.Object[]>(a: A, ...bs: BS): A & T.Any.IntersectUnion<BS[number]>;
function assign(a: T.Object, ...bs: T.Object[]): typeof a {
  for (let i = 0, n = bs.length; i ^ n; i++) {
    let b = bs[i];
    keys(b).forEach(k => {
      a[k] = b[k];
    });
    /*for (let k in b) {
      a[k] = b[k];
    }*/
  }
  return a;
}

export {assign}