import {
  T, $, DS
} from 'lib'

let sum: (n: T.Int, acc?: T.Int, cont?: $.Y.Cont<T.Int>) => T.Int;
sum = $.Y.trampoline(
  $.Y.Gen_cps((sum, [n, acc = 0, cont = (_ => _) as $.Y.Cont<T.Int>]) => (
    n == 0 ?
    cont(0 + acc) :
    sum(n - 1, n + acc, cont)
  ))
);
sum = $.Y.trampoline(
  $.Y.Gen_cps((sum, [n, acc = 0, cont = (_ => _) as $.Y.Cont<T.Int>]) => (
    n == 0 ?
    cont(0 + acc) :
    sum(n - 1, n + acc, acc => (
      sum(0, acc, _ => cont(_))
    ))
  ))
);

let concat1: (n: T.Int) => DS.Array<T.Int>;
concat1 = (function () {
  let concat: (n: T.Int, acc?: DS.Array<T.Int>, cont?: $.Y.Cont<DS.Array<T.Int>>) => DS.Array<T.Int>;
  concat = $.Y.trampoline(
    $.Y.Gen_cps((concat, [n, acc = new DS.Array.ES6<T.Int>(), cont = (_ => _) as $.Y.Cont<DS.Array<T.Int>>]) => (
      n == 0 ?
      cont(acc.concat(new DS.Array.ES6([0])).reverse()) :
      concat(n - 1, acc.concat(new DS.Array.ES6([n])), cont)
    ))
  );
  return concat;
})();
concat1 = (function () {
  let concat: (n: T.Int, i?: T.Int, acc?: DS.Array<T.Int>, cont?: $.Y.Cont<DS.Array<T.Int>>) => DS.Array<T.Int>;
  concat = $.Y.trampoline(
    $.Y.Gen_cps((concat, [n, i = 0, acc = new DS.Array.ES6<T.Int>(), cont = (_ => _) as $.Y.Cont<DS.Array<T.Int>>]) => (
      n < i ?
      cont(acc) :
      concat(n, i + 1, acc.concat(new DS.Array.ES6([i])), cont)
    ))
  );
  return concat;
})();

let concat2: (n: T.Int) => {l: DS.Array<T.Int>; r: DS.Array<T.Int>};
concat2 = (function () {
  let concat: (n: T.Int, i?: T.Int, acc?: {l: DS.Array<T.Int>; r: DS.Array<T.Int>}, cont?: $.Y.Cont<{l: DS.Array<T.Int>; r: DS.Array<T.Int>}>) => {l: DS.Array<T.Int>; r: DS.Array<T.Int>};
  concat = $.Y.trampoline(
    $.Y.Gen_cps((concat, [n, i = 0, acc = {l: new DS.Array.ES6<T.Int>(), r: new DS.Array.ES6<T.Int>()}, cont = (_ => _) as $.Y.Cont<{l: DS.Array<T.Int>; r: DS.Array<T.Int>}>]) => {
      if (n < i) {
        return 0 ||
        cont(acc);
      } else {
        if (i % 2 == 0) {
          acc.l.push(i);
          return 0 ||
          concat(n, i + 1, acc, acc => (
            concat(n, i + 2, acc, cont)
          ));
        } else {
          acc.r.push(i);
          return 0 ||
          concat(n, i + 1, acc, acc => (
            concat(n, i + 2, acc, cont)
          ));
        }
      }
    })
  );
  return concat;
})();
concat2 = (function () {
  let concat: (n: T.Int, i?: T.Int, acc?: {l: DS.Array<T.Int>; r: DS.Array<T.Int>}, cont?: $.Y.Cont<{l: DS.Array<T.Int>; r: DS.Array<T.Int>}>, brk?: T.Bool) => {l: DS.Array<T.Int>; r: DS.Array<T.Int>};
  concat = $.Y.trampoline(
    $.Y.Gen_cps((concat, [n, i = 0, acc = {l: new DS.Array.ES6<T.Int>(), r: new DS.Array.ES6<T.Int>()}, cont = (_ => _) as $.Y.Cont<{l: DS.Array<T.Int>; r: DS.Array<T.Int>}>, brk = false]) => {
      if (brk)
        return 0 ||
        cont(acc);
      if (n < i) {
        return 0 ||
        concat(n, i, acc, cont, true);
      } else {
        if (i % 2 == 0) {
          acc.l.push(i);
          return 0 ||
          concat(n, i + 1, acc, acc => (
            concat(n, i + 2, acc, cont)
          ));
        } else {
          acc.r.push(i);
          return 0 ||
          concat(n, i + 1, acc, acc => (
            concat(n, i + 2, acc, cont)
          ));
        }
      }
    })
  );
  return concat;
})();

let fn = (function (fns) {
  type TFunctions = typeof fns;
  type TTag = keyof TFunctions;
  return 0 ||
  ((tag: TTag) => fns[tag]());
})({
  sum: () => {
    console.log(sum(1e6));
  },
  concat2: () => {
    for (let n = 0; n ^ 22; n++) {
      let {l, r} = concat2(n);
      console.log({
        n,
        l: l.Array('_')('array').length,
        r: r.Array('_')('array').length,
      });
    }
  },
});

fn('concat2')