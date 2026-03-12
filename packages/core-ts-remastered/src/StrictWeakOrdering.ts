import * as T from 'lib/type'
import * as $ from 'lib/$0'

interface StrictWeakOrdering<T> {
  (a: T, b: T): T.Bool;
}
declare namespace StrictWeakOrdering {
  interface Static {
    min: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
    max: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
    less: <T>(less: StrictWeakOrdering<T>) => StrictWeakOrdering<T>;
    arrayLess: <T>(less: StrictWeakOrdering<T>) => StrictWeakOrdering<T[]>;
  }
}

let StrictWeakOrdering = (function (): StrictWeakOrdering.Static {
  let min: StrictWeakOrdering.Static['min'];
  min = (
    less => 
    (...as) => {
      if (as.length == 0) {
        throw new Error(`The minimum of a group of zero argument cannot be determined.`);
      }
      type T = (typeof as)[T.Int];
      let min: (as: T[], less: StrictWeakOrdering<T>, i?: T.Int, acc?: T) => T;
      min = $.Y(min => (as, less, i = 0, acc = as[i]) => {
        let a = as[i];
        return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
      });
      min = $.Y.trampoline(
        $.Y.Gen_tailrec(
          (min, [as, less, i = 0, acc = as[i]]) => {
            let a = as[i];
            return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
          }
        )
      );
      return min(as, less);
    }
  );

  let max: StrictWeakOrdering.Static['max'];
  max = (
    less => 
    (...as) =>
    $.applyL($.create<typeof less>((a, b) => less(b, a)))(less => (
      min(less)(...as)
    ))
  );

  let arrayLess: StrictWeakOrdering.Static['arrayLess'];
  arrayLess = (
    less => 
    (as, bs) => (
      as.length == 0 || bs.length == 0 || (
        $.applyL(
          $.Y.trampoline<(i?: T.Int, n?: T.Int, acc?: T.Bool) => T.Bool>(
            $.Y.Gen_tailrec((arrayLess, [i = 0, n = min<T.Int>((a, b) => a < b)(as.length, bs.length), acc = true]) => (
              !acc || !(i ^ n) ? acc : arrayLess(i + 1, n, acc && less(as[i], bs[i]))
            ))
          )
        )
        (_ => _())
      )
    )
  );

  return {
    min,
    max,
    less: less => less,
    arrayLess,
  };
})();

export {StrictWeakOrdering}
export default StrictWeakOrdering;