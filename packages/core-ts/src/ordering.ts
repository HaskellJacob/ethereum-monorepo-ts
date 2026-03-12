import * as T from 'lib/type'
import {
  $define,
  $applyL,
  $applyR,
  $create,
} from 'lib/common'
import {$trampoline} from 'lib/trampoline'

interface StrictWeakOrdering<T> {
  (a: T, b: T): T.Bool;
}
declare namespace StrictWeakOrdering {
  interface Less {
    <T>(a: T, b: T): T.Bool;
  }
}

let min: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
min = less => (...as) => {
  if (as.length == 0) {
    throw new Error(`The minimum of a group of zero argument cannot be determined.`);
  }
  type T = (typeof as)[T.Int];
  let min: (as: T[], less: StrictWeakOrdering<T>, i?: T.Int, acc?: T) => T;
  min = $define(f => (as, less, i = 0, acc = as[i], min = f()) => {
    let a = as[i];
    return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
  });
  min = $trampoline((min, as, less, i = 0, acc = as[i]) => {
    let a = as[i];
    return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
  });
  return min(as, less);
};

let max: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
max = less => (...as) => (
  $applyL($create<typeof less>((a, b) => less(b, a)))(less => (
    min(less)(...as)
  ))
);

let less: StrictWeakOrdering.Less = (a, b) => a < b;

let arrayLess: <T>(less: StrictWeakOrdering<T>) => StrictWeakOrdering<T[]> = (
  less => (as, bs) => (
    as.length == 0 || bs.length == 0 || (
      $applyL(
        $trampoline<[i?: T.Int, n?: T.Int, acc?: T.Bool], T.Bool>(
          (arrayLess, i = 0, n = min<T.Int>((a, b) => a < b)(as.length, bs.length), acc = true) => (
            !acc || !(i ^ n) ? acc : arrayLess(i + 1, n, acc && less(as[i], bs[i]))
          )
        )
      )
      (_ => _())
    )
  )
);

let StrictWeakOrdering = {
  min,
  max,
  less,
  arrayLess,
};

export { StrictWeakOrdering }