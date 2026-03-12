import {
  T,
  $create,
} from 'lib'

interface X<A> {
	(x: X<A>): A;
}

let Y: <TFn extends T.Fn>(gen: (f: TFn) => TFn) => TFn;
Y = <TFn extends T.Fn>(gen: (f: TFn) => TFn) => (
  (x => x(x))(
    $create<X<TFn>>(x => gen(((...as: T.Fn.Args<TFn>) => x(x)(...as)) as TFn))
  )
);

export {Y}