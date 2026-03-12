import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Monoid/Endo/TypeClass'

interface EndoSymbols {
  readonly Endo: unique symbol;
  readonly fn: unique symbol;
}
const EndoSymbols = {
  Endo: Symbol('Endo T0'),
  fn: Symbol('Endo.prototype.fn'),
} as EndoSymbols;
let _ = EndoSymbols;

declare namespace Endo {
  interface Class {
    [_.Endo]: true;
  }
  
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Endo extends Endo.Kind, T0> = KindToHKT<T0>[Endo];

  interface Template<Endo extends Endo.Kind, T0>
  extends
  Endo.Class {
    Endo: <TName extends keyof (typeof _)>(this: HKT<Endo, T0>, name: TName) => Template<Endo, T0>[(typeof _)[TName]];
    [_.fn]: (_: T0) => T0;
    unwrap: (this: HKT<Endo, T0>) => (_: T0) => T0;
    apply: this['unwrap'];
  }

  namespace Base {
    interface Template<Endo extends Endo.Kind, T0>
    extends
    T.Object.Pick<Endo.Template<Endo, T0>, typeof _['Endo'] | typeof _['fn']> {
      newEndo: <T0>(fn?: (_: T0) => T0) => HKT<Endo, T0>;
    }
  }
  interface Base<T0> extends Base.Template<Endo.Kind, T0> {}

  type Constructor = <T0 = T.Any>() => C.Class<Endo<T0>> & C.Class<{}, [fn?: (_: T0) => T0]>;
  interface Static {
    apply: <T0>(_: Endo<T0>) => (_: T0) => T0;
    run: <T0>(_: T0) => (_: Endo<T0>) => T0;
    TypeClass: typeof TypeClass;
  }
}
interface Endo<T0>
extends
Endo.Template<'Data.Monoid.Endo', T0>, Endo.Base.Template<'Data.Monoid.Endo', T0> {
}

let EndoMixin = <T0 = T.Any>() => new C.Mixin<
  C.Class<Endo<T0>>,
  C.Class<Endo.Base<T0>>
>(() => {
  let Endo = new C.Class<Endo<T0>>(
    function (this) {
      this[_.Endo] = true;
    }
  );
  Endo.prototype.Endo = function (this, name) {
    return this[_[name]];
  };
  Endo.prototype.unwrap = function (this) {
    return this.Endo('fn');
  };
  Endo.prototype.apply = function (this) {
    return this.Endo('fn');
  };
  return Endo;
});

let Endo = (function (): Endo.Constructor & Endo.Static {
  let Endo: Endo.Constructor = U.placeholder();
  let EndoBase = <T0>() => (function () {
    let EndoBase = new C.Class<Endo.Base<T0>, [fn?: (_: T0) => T0]>(
      function (this, fn = _ => _) {
        this[_.Endo] = true;
        this[_.fn] = fn;
      }
    );
    EndoBase.prototype.newEndo = <T0>(fn = (_: T0) => _) => new (EndoAlias<T0>())(fn);
    return EndoBase;
  })();
  Endo = <T0>() => (function () {
    let Endo = (
      C.mix(EndoBase<T0>())
      .with(EndoMixin<T0>())
      .Class()
    );
    return Endo;
  })();
  let apply: Endo.Static['apply'];
  apply = endo => endo.apply();
  let run: Endo.Static['run'];
  run = _ => endo => apply(endo)(_);
  return P.Object.assign(Endo, {
    apply,
    run,
    TypeClass,
  })
})();
let EndoAlias = Endo;

export {Endo, EndoMixin, EndoSymbols}

declare module 'lib/Haskell/Type/Data/Monoid/Endo/Endo' {
  namespace Endo {
    interface KindToHKT<T0> {
      ['Data.Monoid.Endo']: Endo<T0>;
    }
  }
}