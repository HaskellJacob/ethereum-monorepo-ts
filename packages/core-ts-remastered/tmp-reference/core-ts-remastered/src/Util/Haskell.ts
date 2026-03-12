import {define} from 'lib/Util/Common'

interface Haskell {
  id: <A>(_: A) => A;
  const: <A>(_: A) => <B>(_: B) => A;
  flip: <A, B, C>(_: (_: A) => (_: B) => C) => (_: B) => (_: A) => C;
  compose: <B, C>(_: (_: B) => C) => <A>(_: (_: A) => B) => (_: A) => C;
  ['(.)']: this['compose'];
  ['($)']: <A, B>(_: (_: A) => B) => (_: A) => B;
  apply: this['($)'];
  ['(&)']: <A>(_: A) => <B>(_: (_: A) => B) => B;
  fix: <A>(f: (rec: (_: A) => A) => (_: A) => A) => (_: A) => A;
  on: <B, C>(fBinary: (_: B) => (_: B) => C) => <A>(fUnary: (_: A) => B) => (_: A) => (_: A) => C;
}
let Haskell = define<Haskell>(Haskell => ({
  id: _ => _,
  const: a => b => a,
  flip: f => b => a => f(a)(b),
  compose: fBC => fAB => a => fBC(fAB(a)),
  '(.)': _ => Haskell().compose(_),
  '($)': fAB => a => fAB(a),
  apply: _ => Haskell()['($)'](_),
  '(&)': a => fAB => fAB(a),
  fix: <A>(f: (rec: (_: A) => A) => (_: A) => A) => (
    define<(_: A) => A>(recThunk => (
      f(_ => recThunk()(_))
    ))
  ),
  on: fBBC => fAB => a0 => a1 => fBBC(fAB(a0))(fAB(a1)),
}));
let haskell: <TMethod extends keyof Haskell>(method: TMethod) => Haskell[TMethod];
haskell = method => Haskell[method];

export {haskell, haskell as h}