import {Gen, Gen_, Gen_tailrec, Gen_tailrec_, Gen_cps, Gen_cps_, Gen_cps_memoizable, Cont, Y, Y_memoized, Y_trampoline} from 'lib/Y/proto'

let SumGen: Gen<(n: number) => number>;
SumGen = Gen_((sum, [n]) => (
  (n == 0) ?
  0 :
  (n + sum(n - 1))
));

let SumGen_tailrec: Gen_tailrec<(n: number, acc?: number) => number>;
SumGen_tailrec = Gen_tailrec_((sum, [n, acc = 0]) => (
  (n == 0) ?
  acc + 0 :
  sum(n - 1, acc + n) 
));

let SumGen_cps: Gen_cps<(n: number, cont?: Cont<number>) => number>;
SumGen_cps = Gen_cps_((sum, [n, cont = (acc: number) => acc]) => (
  (n == 0) ?
  cont(0) :
  sum(n - 1, acc => (
    cont(acc + n)
  ))
));

let FibGen: Gen<(n: number) => number>;
FibGen = Gen_((fib, [n]) => (
  (n == 0) ?
  0 :
  (n == 1) ?
  1 :
  (fib(n - 1) + fib(n - 2))
));

let FibGen_cps: Gen_cps<(n: number, cont?: Cont<number>) => number>;
FibGen_cps = Gen_cps_((fib, [n, cont = (acc: number) => acc]) => (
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
  Gen_cps_((fib, [n, cont = (acc: number) => acc]) => (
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

let FibGen_cps_0: Gen_cps_memoizable<(cached: (k: number, v?: number) => [boolean, number], n: number, cont?: Cont<number>) => number>;
FibGen_cps_0 = Gen_cps_((fib, [cached, n, cont = (acc: number) => acc]) => {
  let [exists, v] = cached(n);
  return 0 ||
  exists ?
  cont(v) :
  (n == 0) ?
  cont(cached(n, 0)[1]) :
  (n == 1) ?
  cont(cached(n, 1)[1]) :
  fib(cached, n - 1, acc0 => (
    fib(cached, n - 2, acc1 => (
      cont(cached(n, acc0 + acc1)[1])
    ))
  ));
});

let answer = () => 123;

({
  0: () => {answer = () => Y(SumGen)(100)},
  1: () => {answer = () => Y_memoized(FibGen)(100)},
  2: () => {answer = () => Y(Gen.memoize(FibGen))(100)},
  3: () => {answer = () => Y_trampoline(SumGen_tailrec)(100)},
  4: () => {answer = () => Y_trampoline(SumGen_cps)(1000)},
  5: () => {answer = () => Y_trampoline(FibGen_cps)(100)},
  6: () => {answer = () => Y_trampoline(Gen.memoize_cps(FibGen_cps_0))((k, v = -1) => [false, v], 100)},
})['1']();

console.log(answer())