import * as T from 'lib/type'
import {Function} from '@jacob-haskell-curry/core/Function'
import * as $ from 'lib/common'

declare namespace Y {
  interface X<T> {
    (x: X<T>): T;
  }
  
  interface X_<A> {
    (x: X_<A>, i: T.Int): A;
  }

  interface Gen<
    XX extends Gen.XX = Gen.XX
  > {
    (xx: XX): XX;
  }
  namespace Gen {
    interface XX {
      (...args: T.Any[]): T.Any;
    }
  }

  interface Thunk<T> {
    evaluate: () => T;
  }
  namespace Thunk {
    type Maybe<T> = T | Thunk<T>;
  }

  interface Step<
    XX extends Gen.XX
  > {
    (...y: Function.Args<XX>): Thunk.Maybe<Function.Ret<XX>>;
  }

  interface Gen_tailrec<
    XX extends Gen.XX = Gen.XX
  > {
    (xx: Step<XX>): Step<XX>;
  }

  interface Gen_cps<
    XX extends Gen.XX = Gen.XX
  > extends Gen_tailrec<XX> {}

  interface Cont<T> {
    (acc: T): [acc: Thunk.Maybe<T>][0];
  }
}
interface Y {
  <XX extends Y.Gen.XX>(Gen: Y.Gen<XX>): XX;
  basic: <XX extends Y.Gen.XX>(Gen: Y.Gen<XX>) => XX;
  _: <XX extends Y.Gen.XX>(gen: (xx: XX, i: T.Int) => XX) => XX;
  trampoline: <XX extends Y.Gen.XX>(Gen: Y.Gen_tailrec<XX>) => XX;
  cont: <TAcc>(acc: TAcc) => Function.Ret<Y.Cont<TAcc>>;
  Gen: (
    <Y extends T.Any[], XXY>(f: (xx: (...y: Y) => XXY, y: Y) => XXY) =>
    Y.Gen<(...y: Y) => XXY>
  );
  Gen_tailrec: (
    <Y extends T.Any[], XXY>(f: (xx: Y.Step<(...y: Y) => XXY>, y: Y) => Y.Thunk.Maybe<XXY>) =>
    Y.Gen_tailrec<(...y: Y) => XXY>
  );
  Gen_cps: (
    <Y extends T.Any[], XXY>(f: (xx: Y.Step<(...y: Y) => XXY>, y: Y) => Y.Thunk.Maybe<XXY>) =>
    Y.Gen_cps<(...y: Y) => XXY>
  );
}
let Y: Y;

Y = (
  <XX extends Y.Gen.XX>(Gen: Y.Gen<XX>) =>
  ((x => x(x))((x => (
    (...y) => Gen(((...y) => x(x)(...y)) as XX)(...y)
  )) as Y.X<XX>))
) as Y;
Y = (
  <XX extends Y.Gen.XX>(Gen: Y.Gen<XX>) =>
  ((x => x(x))((x => (
    Gen(((...y) => x(x)(...y)) as XX)
  )) as Y.X<XX>))
) as Y;

Y.basic = Y;

Y._ = (
  <XX extends Y.Gen.XX>(gen: (xx: XX, i: T.Int) => XX) => {
    let xx: XX;
    return 0 ||
    (x => x(x, 0))(
      $.create<Y.X_<XX>>((x, i) => (
        xx = ((...y) => x(x, i + 1)(...y)) as XX,
        gen(xx, i)
      ))
    );
  }
);

Y.trampoline = (
  <XX extends Y.Gen.XX>(Gen: Y.Gen_tailrec<XX>) => 
  ((...y: Function.Args<XX>) => {
    let xx: Y.Step<XX>;
    xx = ((...y) => new Thunk(() => Gen(xx)(...y))) as Y.Step<XX>;
    let value = Gen(xx)(...y);
    while (value instanceof Thunk)
      value = value.evaluate();
    return value;
  }) as XX
);
Y.trampoline = (
  <XX extends Y.Gen.XX>(Gen: Y.Gen_tailrec<XX>) => 
  ((...y: Function.Args<XX>) => {
    let xx: Y.Step<XX>;
    xx = (
      (x => x(x))((x => (
        (...y) => new Thunk(() => Gen(x(x))(...y))
      )) as Y.X<Y.Step<XX>>)
    );
    let value = Gen(xx)(...y);
    while (value instanceof Thunk)
      value = value.evaluate();
    return value;
  }) as XX
);

Y.cont = acc => acc;

Y.Gen = f => (
  xx =>
  (...y) =>
  f(xx, y)
);

Y.Gen_tailrec = f => (
  xx =>
  (...y) =>
  f(xx, y)
);

Y.Gen_cps = Y.Gen_tailrec;

class Thunk<T> implements Y.Thunk<T> {
  private f: () => T;
  constructor(f: () => T) {
    this.f = f;
  }
  evaluate() {
    return this.f();
  }
}

export {Y}
export default Y