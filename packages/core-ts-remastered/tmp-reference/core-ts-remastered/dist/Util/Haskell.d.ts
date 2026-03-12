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
declare let Haskell: Haskell;
declare let haskell: <TMethod extends keyof Haskell>(method: TMethod) => Haskell[TMethod];
export { haskell, haskell as h };
