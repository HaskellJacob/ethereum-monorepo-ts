import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Monoid/Dual/TypeClass'

interface DualSymbols {
  readonly Dual: unique symbol;
  readonly value: unique symbol;
}
const DualSymbols = {
  Dual: Symbol('Dual T0'),
  value: Symbol('Dual.prototype.value'),
} as DualSymbols;
let _ = DualSymbols;

declare namespace Dual {
  interface Class {
    [_.Dual]: true;
  }
  
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Dual extends Dual.Kind, T0> = KindToHKT<T0>[Dual];

  interface Template<Dual extends Dual.Kind, T0>
  extends
  Dual.Class {
    Dual: <TName extends keyof (typeof _)>(this: HKT<Dual, T0>, name: TName) => Template<Dual, T0>[(typeof _)[TName]];
    [_.value]: T0;
    unwrap: (this: HKT<Dual, T0>) => T0;
  }

  namespace Base {
    interface Template<Dual extends Dual.Kind, T0>
    extends
    T.Object.Pick<Dual.Template<Dual, T0>, typeof _['Dual'] | typeof _['value']> {
      newDual: <T0>(value: T0) => HKT<Dual, T0>;
    }
  }
  interface Base<T0> extends Base.Template<Dual.Kind, T0> {}

  type Constructor = <T0 = T.Any>() => C.Class<Dual<T0>> & C.Class<{}, [value: T0]>;
  interface Static {
    TypeClass: typeof TypeClass;
  }
}
interface Dual<T0>
extends
Dual.Template<'Data.Monoid.Dual', T0>, Dual.Base.Template<'Data.Monoid.Dual', T0> {
}

let DualMixin = <T0 = T.Any>() => new C.Mixin<
  C.Class<Dual<T0>>,
  C.Class<Dual.Base<T0>>
>(() => {
  let Dual = new C.Class<Dual<T0>>(
    function (this) {
      this[_.Dual] = true;
    }
  );
  Dual.prototype.Dual = function (this, name) {
    return this[_[name]];
  };
  Dual.prototype.unwrap = function (this) {
    return this.Dual('value');
  };
  return Dual;
});

let Dual = (function (): Dual.Constructor & Dual.Static {
  let Dual: Dual.Constructor = U.placeholder();
  let DualBase = <T0>() => (function () {
    let DualBase = new C.Class<Dual.Base<T0>, [value: T0]>(
      function (this, value) {
        this[_.Dual] = true;
        this[_.value] = value;
      }
    );
    DualBase.prototype.newDual = <T0>(value: T0) => new (DualAlias<T0>())(value);
    return DualBase;
  })();
  Dual = <T0>() => (function () {
    let Dual = (
      C.mix(DualBase<T0>())
      .with(DualMixin<T0>())
      .Class()
    );
    return Dual;
  })();
  return P.Object.assign(Dual, {
    TypeClass,
  })
})();
let DualAlias = Dual;

export {Dual, DualMixin, DualSymbols}

declare module 'lib/Haskell/Type/Data/Monoid/Dual/Dual' {
  namespace Dual {
    interface KindToHKT<T0> {
      ['Data.Monoid.Dual']: Dual<T0>;
    }
  }
}