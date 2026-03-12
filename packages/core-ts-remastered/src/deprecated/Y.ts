import * as T from 'lib/type'
import * as $ from 'lib/common'

interface X<T> {
  (x: X<T>): T;
}

interface X_<A> {
	(x: X_<A>, i: T.Int): A;
}

interface Gen<
  XX extends (...y: any[]) => any = (...y: any[]) => any
> {
  (xx: XX): XX;
}

class Thunk<T> {
  f: () => T;
  constructor(f: () => T) {
    this.f = f;
  }
  evaluate() {
    return this.f();
  }
}

type Step<
  XX extends (...y: any[]) => any
> = (...y: Parameters<XX>) => Step.State<XX>;
declare namespace Step {
  type State<
    XX extends (...y: any[]) => any
  > = ReturnType<XX> | Thunk<ReturnType<XX>>;
}

interface Gen_tailrec<
  XX extends (...y: any[]) => any = (...y: any[]) => any
> {
  (xx: Step<XX>): Step<XX>;
}

interface Gen_cps<
  XX extends (...y: any[]) => any = (...y: any[]) => any
> extends Gen_tailrec<XX> {}

interface Gen_cps_memoizable<
  XX extends (cached?: (k: any, v?: any) => [exists: boolean, v: any], ...y: any[]) => any = (cached?: (k: any, v?: any) => [exists: boolean, v: any], ...y: any[]) => any
> extends Gen_cps<XX> {}

interface Cont<T> {
  (acc: T): [acc: T | Thunk<T>][0];
}

let cont: <TAcc>(acc: TAcc) => T.Function.Ret<Cont<TAcc>>;
cont = _ => _;

let Y: 
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>) =>
  XX;
Y = (
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>) =>
  ((x => x(x))((x => (
    (...y) => Gen(((...y) => x(x)(...y)) as XX)(...y)
  )) as X<XX>))
);
Y = (
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>) =>
  ((x => x(x))((x => (
    Gen(((...y) => x(x)(...y)) as XX)
  )) as X<XX>))
);

let Y_: <TFn extends T.Function>(gen: (f: TFn, i: T.Int) => TFn) => TFn;
Y_ = <TFn extends T.Function>(gen: (f: TFn, i: T.Int) => TFn) => {
  let xx: TFn;
  return 0 ||
  (x => x(x, 0))(
    $.create<X_<TFn>>((x, i) => (
      xx = ((...as) => x(x, i + 1)(...as)) as TFn,
      gen(xx, i)
    ))
  );
};

let memoize: 
  (cache?: object) => 
  <XX extends (...y: any[]) => any>(xx: XX) =>
  XX;
memoize = (cache = {}) => (
  xx => ((...args) => {
    let key = JSON.stringify(args);
    return cache[key] || (cache[key] = xx(...args));
  }) as typeof xx
);

let Y_memoized: 
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>) =>
  XX;
Y_memoized = (
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>, cache: object = {}) =>
  (x => x(x))(x => (
    (...y) => {
      let key = JSON.stringify(y);
      if (cache[key])
        return cache[key];
      let value = Gen(((...y) => x(x)(...y)) as XX)(...y);
      return (cache[key] = value);
    }
  ) as XX)
);
Y_memoized = (
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>) => {
    let xx: XX;
    let _memoize = memoize();
    return 0 ||
    (x => x(x))(x => _memoize((
      xx = ((...y) => x(x)(...y)) as XX,
      Gen(xx)
    )));
  }
);

let memoizeGen: <TGen extends Gen>(Gen: TGen) => TGen;
memoizeGen = Gen => {
  let _memoize = memoize();
  return 0 ||
  (xx => _memoize(Gen(xx))) as typeof Gen;
};

let memoizeGen_cps: <TGen extends Gen_cps_memoizable>(Gen: TGen) => TGen;
memoizeGen_cps = Gen => {
  let cache: object = {};
  let cached: (k: any, v?: any) => [exists: boolean, v: any];
  cached = (k, v) => (
    (typeof cache[k] !== 'undefined') ?
    [true, cache[k]] :
    [false, cache[k] = v]
  );
  return 0 ||
  (xx => (_, ...y) => Gen(xx)(cached, ...y)) as typeof Gen;
};

let Gen_: 
  <Y extends any[], XXY>(f: (xx: (...y: Y) => XXY, y: Y) => XXY) =>
  Gen<(...y: Y) => XXY>;
Gen_ = f => (
  xx =>
  (...y) =>
  f(xx, y)
);

let Gen_tailrec_: 
  <Y extends any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => XXY | Thunk<XXY>) =>
  Gen_tailrec<(...y: Y) => XXY>;
Gen_tailrec_ = f => (
  xx =>
  (...y) =>
  f(xx, y)
);

let Gen_cps_: 
  <Y extends any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => XXY | Thunk<XXY>) =>
  Gen_cps<(...y: Y) => XXY>;
Gen_cps_ = Gen_tailrec_;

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

let Gen = {
  memoize: memoizeGen,
  memoize_cps: memoizeGen_cps,
  Sum: SumGen,
  Sum_tailrec: SumGen_tailrec,
  Sum_cps: SumGen_cps,
  Fib: FibGen,
  Fib_cps: FibGen_cps,
};

let _trampoline: typeof Y;
_trampoline = (
  <XX extends (...y: any[]) => any>(Gen: Gen<XX>) => 
  ((...y) => {
    class Thunk<T> {
      f: () => T;
      constructor(f: () => T) {
        this.f = f;
      }
      evaluate() {
        return this.f();
      }
    }
    let xx: XX;
    xx = ((...y) => new Thunk(() => Gen(xx)(...y))) as XX;
    let value = Gen(xx)(...y);
    while (value instanceof Thunk)
      value = value.evaluate();
    return value;
  }) as XX
);

let trampoline:
  <XX extends (...y: any[]) => any>(Gen: Gen_tailrec<XX>) =>
  XX;
trampoline = (
  <XX extends (...y: any[]) => any>(Gen: Gen_tailrec<XX>) => 
  ((...y: Parameters<XX>) => {
    let xx: Step<XX>;
    xx = ((...y) => new Thunk(() => Gen(xx)(...y))) as Step<XX>;
    let value = Gen(xx)(...y);
    while (value instanceof Thunk)
      value = value.evaluate();
    return value;
  }) as XX
);
trampoline = (
  <XX extends (...y: any[]) => any>(Gen: Gen_tailrec<XX>) => 
  ((...y: Parameters<XX>) => {
    let xx: Step<XX>;
    xx = (
      (x => x(x))((x => (
        (...y) => new Thunk(() => Gen(x(x))(...y))
      )) as X<Step<XX>>)
    );
    let value = Gen(xx)(...y);
    while (value instanceof Thunk)
      value = value.evaluate();
    return value;
  }) as XX
);

let Y_trampoline = trampoline;

let answer = () => Y(SumGen)(100);
answer = () => Y_memoized(FibGen)(100);
answer = () => Y(Gen.memoize(Gen.Fib))(100);
answer = () => Y_trampoline(Gen.Sum_tailrec)(100);
answer = () => Y_trampoline(Gen.Sum_cps)(1000);
answer = () => Y_trampoline(Gen.Fib_cps)(100);
answer = () => Y_trampoline(Gen.memoize_cps(FibGen_cps_0))((k, v = -1) => [false, v], 100);

//console.log(answer());

export {
  X,
  X_,
  Gen,
  Gen_tailrec,
  Gen_cps,
  Gen_cps_memoizable,
  //Thunk,
  Step,
  Cont,
  cont,
  Y,
  Y_,
  Y_memoized,
  Y_trampoline,
  //trampoline,
  Gen_,
  Gen_cps_,
  Gen_tailrec_,
}