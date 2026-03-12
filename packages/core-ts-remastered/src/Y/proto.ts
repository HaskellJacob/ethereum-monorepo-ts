import * as T from 'lib/type'
import {Function} from '@jacob-haskell-curry/core/Function'
import * as $ from 'lib/common'

interface X<T> {
  (x: X<T>): T;
}

interface X_<A> {
	(x: X_<A>, i: T.Int): A;
}

interface Gen<
  XX extends Gen.Function = Gen.Function
> {
  (xx: XX): XX;
}
declare namespace Gen {
  interface Function {
    (...args: T.Any[]): T.Any;
  }
  namespace Function {
    interface Memoize {
      (cached?: (k: T.Any, v?: T.Any) => [exists: T.Bool, v: T.Any], ...y: T.Any[]): T.Any;
    }
  }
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
declare namespace Thunk {
  type Maybe<T> = T | Thunk<T>;
}

/*interface Step<
  XX extends Gen.Function
> {
  (...y: Function.Args<XX>): Thunk.Maybe<Function.Ret<XX>>;
}*/
type Step<XX> = (...y: Function.Args<XX>) => Thunk.Maybe<Function.Ret<XX>>;;

interface Gen_tailrec<
  XX extends Gen.Function = Gen.Function
> {
  (xx: Step<XX>): Step<XX>;
}

interface Gen_cps<
  XX extends Gen.Function = Gen.Function
> extends Gen_tailrec<XX> {}

interface Gen_cps_memoizable<
  XX extends Gen.Function.Memoize = Gen.Function.Memoize
> extends Gen_cps<XX> {}

interface Cont<T> {
  (acc: T): [acc: Thunk.Maybe<T>][0];
}

let cont: <TAcc>(acc: TAcc) => Function.Ret<Cont<TAcc>>;
cont = _ => _;

let Y: <XX extends Gen.Function>(Gen: Gen<XX>) => XX;
Y = (
  <XX extends Gen.Function>(Gen: Gen<XX>) =>
  ((x => x(x))((x => (
    (...y) => Gen(((...y) => x(x)(...y)) as XX)(...y)
  )) as X<XX>))
);
Y = (
  <XX extends Gen.Function>(Gen: Gen<XX>) =>
  ((x => x(x))((x => (
    Gen(((...y) => x(x)(...y)) as XX)
  )) as X<XX>))
);

let Y_: <XX extends Gen.Function>(gen: (xx: XX, i: T.Int) => XX) => XX;
Y_ = <XX extends Gen.Function>(gen: (xx: XX, i: T.Int) => XX) => {
  let xx: XX;
  return 0 ||
  (x => x(x, 0))(
    $.create<X_<XX>>((x, i) => (
      xx = ((...y) => x(x, i + 1)(...y)) as XX,
      gen(xx, i)
    ))
  );
};

let memoize: 
  (cache?: object) => 
  <XX extends Gen.Function>(xx: XX) =>
  XX;
memoize = (cache = {}) => (
  xx => ((...args) => {
    let key = JSON.stringify(args);
    return cache[key] || (cache[key] = xx(...args));
  }) as typeof xx
);

let Y_memoized: 
  <XX extends Gen.Function>(Gen: Gen<XX>) =>
  XX;
Y_memoized = (
  <XX extends Gen.Function>(Gen: Gen<XX>, cache: object = {}) =>
  (x => x(x))($.create<X<XX>>(
    x => (
      (...y) => {
        let key = JSON.stringify(y);
        if (cache[key])
          return cache[key];
        let value = Gen(((...y) => x(x)(...y)) as XX)(...y);
        return (cache[key] = value);
      }
    ) as XX
  ))
);
Y_memoized = (
  <XX extends Gen.Function>(Gen: Gen<XX>) => {
    let xx: XX;
    let _memoize = memoize();
    return 0 ||
    (x => x(x))($.create<X<XX>>(
      x => _memoize((
        xx = ((...y) => x(x)(...y)) as XX,
        Gen(xx)
      ))
    ));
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
  let cached: (k: T.Any, v?: T.Any) => [exists: T.Bool, v: T.Any];
  cached = (k, v) => (
    (typeof cache[k] !== 'undefined') ?
    [true, cache[k]] :
    [false, cache[k] = v]
  );
  return 0 ||
  (xx => (_, ...y) => Gen(xx)(cached, ...y)) as typeof Gen;
};

let Gen_: 
  <Y extends T.Any[], XXY>(f: (xx: (...y: Y) => XXY, y: Y) => XXY) =>
  Gen<(...y: Y) => XXY>;
Gen_ = f => (
  xx =>
  (...y) =>
  f(xx, y)
);

let Gen_tailrec_: 
  <Y extends T.Any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => Thunk.Maybe<XXY>) =>
  Gen_tailrec<(...y: Y) => XXY>;
Gen_tailrec_ = f => (
  (xx) =>
  (...y) =>
  f(xx, y)
);
type e =Step<(...y: [1,2]) => 3>;
let a: e = (...y) => 3;

let Gen_cps_: 
  <Y extends T.Any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => Thunk.Maybe<XXY>) =>
  Gen_cps<(...y: Y) => XXY>;
Gen_cps_ = Gen_tailrec_;

let _trampoline: typeof Y;
_trampoline = (
  <XX extends Gen.Function>(Gen: Gen<XX>) => 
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
  <XX extends Gen.Function>(Gen: Gen_tailrec<XX>) =>
  XX;
trampoline = (
  <XX extends Gen.Function>(Gen: Gen_tailrec<XX>) => 
  ((...y: Function.Args<XX>) => {
    let xx: Step<XX>;
    xx = ((...y) => new Thunk(() => Gen(xx)(...y))) as Step<XX>;
    let value = Gen(xx)(...y);
    while (value instanceof Thunk)
      value = value.evaluate();
    return value;
  }) as XX
);
trampoline = (
  <XX extends Gen.Function>(Gen: Gen_tailrec<XX>) => 
  ((...y: Function.Args<XX>) => {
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

let Gen = {
  memoize: memoizeGen,
  memoize_cps: memoizeGen_cps,
};

export {
  X,
  X_,
  Gen,
  Gen_tailrec,
  Gen_cps,
  Gen_cps_memoizable,
  Thunk,
  Step,
  Cont,
  cont,
  Y,
  Y_,
  Y_memoized,
  Y_trampoline,
  trampoline,
  Gen_,
  Gen_cps_,
  Gen_tailrec_,
}