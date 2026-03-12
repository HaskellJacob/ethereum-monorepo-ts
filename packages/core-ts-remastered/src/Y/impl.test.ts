import {Y} from 'lib/Y/impl'

let SumGen: Y.Gen<(n: number) => number>;
SumGen = Y.Gen((sum, [n]) => (
  (n == 0) ?
  0 :
  (n + sum(n - 1))
));

let SumGen_tailrec: Y.Gen_tailrec<(n: number, acc?: number) => number>;
SumGen_tailrec = Y.Gen_tailrec((sum, [n, acc = 0]) => (
  (n == 0) ?
  acc + 0 :
  sum(n - 1, acc + n) 
));

let SumGen_cps: Y.Gen_cps<(n: number, cont?: Y.Cont<number>) => number>;
SumGen_cps = Y.Gen_cps((sum, [n, cont = (acc: number) => acc]) => (
  (n == 0) ?
  cont(0) :
  sum(n - 1, acc => (
    cont(acc + n)
  ))
));

let FibGen: Y.Gen<(n: number) => number>;
FibGen = Y.Gen((fib, [n]) => (
  (n == 0) ?
  0 :
  (n == 1) ?
  1 :
  (fib(n - 1) + fib(n - 2))
));

let FibGen_cps: Y.Gen_cps<(n: number, cont?: Y.Cont<number>) => number>;
FibGen_cps = Y.Gen_cps((fib, [n, cont = (acc: number) => acc]) => (
  (n == 0) ?
  cont(0) :
  (n == 1) ?
  cont(1) :
  fib(n - 1, acc0 => (
    fib(n - 2, acc1 => (
      cont(acc0 + acc1)
    ))
  ))
));
FibGen_cps = (function () {
  let cache: object = {};
  return 0 ||
  Y.Gen_cps((fib, [n, cont = (acc: number) => acc]) => (
    n in cache ?
    cont(cache[n]) :
    (n == 0) ?
    cont(cache[n] = 0) :
    (n == 1) ?
    cont(cache[n] = 1) :
    fib(n - 1, acc0 => (
      fib(n - 2, acc1 => (
        cont(cache[n] = acc0 + acc1)
      ))
    ))
  ));
})();

let answer = () => 123;

({
  0: () => {answer = () => Y(SumGen)(100)},
  //1: () => {answer = () => Y.memoized(FibGen)(100)},
  //2: () => {answer = () => Y(Y.Gen.memoize(FibGen))(100)},
  3: () => {answer = () => Y.trampoline(SumGen_tailrec)(100)},
  4: () => {answer = () => Y.trampoline(SumGen_cps)(1000)},
  5: () => {answer = () => Y.trampoline(FibGen_cps)(100)},
})['5']();

console.log(answer())