import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Function/Function1/TypeClass'
import {Function2, Function2Mixin, Function2Symbols} from 'lib/Haskell/Type/Data/Function/Function2'

interface Function1Symbols {
  readonly Function1: unique symbol;
}
const Function1Symbols = {
  Function1: Symbol('Function1 T0'),
} as Function1Symbols;
let _ = Function1Symbols;
let _0 = Function2Symbols;

declare namespace Function1 {
  interface Class {
    [_.Function1]: true;
  }
  
  interface KindToHKT<T0>
  extends
  Function2.KindToHKT<T0, T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Function1 extends Function1.Kind, T0> = KindToHKT<T0>[Function1];

  interface Template<Function1 extends Function1.Kind, T0>
  extends
  Function1.Class,
  Function2.Template<Function1, T0, T0> {
    Function1: <TName extends keyof (typeof _)>(this: HKT<Function1, T0>, name: TName) => Template<Function1, T0>[(typeof _)[TName]];
  }

  namespace Base {
    interface Template<Function1 extends Function1.Kind, T0>
    extends
    T.Object.Pick<Function1.Template<Function1, T0>, typeof _['Function1'] | typeof _0['fn']>,
    Function2.Template<Function1, T0, T0>, Function2.Base.Template<Function1, T0, T0> {
      newFunction1: <T0>(fn: (_: T0) => T0) => HKT<Function1, T0>;
    }
  }
  interface Base<T0> extends Base.Template<Function1.Kind, T0> {}

  type Constructor = <T0 = T.Any>() => C.Class<Function1<T0>> & C.Class<{}, [fn: (_: T0) => T0]>;
  interface Static {
    id: <T0>() => Function1<T0>;
  }
}
interface Function1<T0>
extends
Function1.Template<'Data.Function1', T0>, Function1.Base.Template<'Data.Function1', T0> {
}

let Function1Mixin = <T0 = T.Any>() => new C.Mixin<
  C.Class<Function1<T0>>,
  C.Class<Function1.Base<T0>>
>(() => {
  let Function1 = new C.Class<Function1<T0>>(
    function (this) {
      this[_.Function1] = true;
    }
  );
  Function1.prototype.Function1 = function (this, name) {
    return this[_[name]];
  };
  return Function1;
});

let Function1 = (function (): Function1.Constructor & Function1.Static {
  let Function1: Function1.Constructor = U.placeholder();
  let Function1Base = <T0>() => (function () {
    let Function1Base = (
      C.mix(Function2.Base<T0, T0>())
      .with(Function2Mixin<T0, T0>())
      .Class()
    ) as C.Class<Function1.Base<T0>, [fn: (_: T0) => T0]>;
    Function1Base.prototype[_.Function1] = true;
    Function1Base.prototype.newFunction1 = <T0>(fn: (_: T0) => T0) => new (Function1Alias<T0>())(fn);
    return Function1Base;
  })();
  Function1 = <T0>() => (function () {
    let Function1 = (
      C.mix(Function1Base<T0>())
      .with(Function1Mixin<T0>())
      .Class()
    );
    return Function1;
  })();
  let id: Function1.Static['id'];
  id = <T0>() => new (Function1Alias<T0>())(_ => _);
  return P.Object.assign(Function1, {
    id,
  })
})();
let Function1Alias = Function1;

export {Function1, Function1Mixin, Function1Symbols}

declare module 'lib/Haskell/Type/Data/Function/Function1/Function1' {
  namespace Function1 {
    interface KindToHKT<T0> {
      ['Data.Function1']: Function1<T0>;
    }
  }
}
declare module 'lib/Haskell/Type/Data/Function/Function2/Function2' {
  namespace Function2 {
    interface KindToHKT<T0, T1> {
      ['Data.Function1']: Function1<T0>;
    }
  }
}