import {
  T,
  $,
} from '@packages/core'

interface X<A> {
	(x: X<A>): A;
}

let Y: <TFn extends T.Function>(gen: (f: TFn) => TFn) => TFn;
Y = <TFn extends T.Function>(gen: (f: TFn) => TFn) => {
  let xx: TFn;
  return 0 ||
  (x => x(x))(
    $.create<X<TFn>>(x => (
      xx = ((...as) => x(x)(...as)) as TFn,
      gen(xx)
    ))
  );
};

interface X_<A> {
	(x: X_<A>, i: T.Int): A;
}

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

export {Y, X, Y_, X_}