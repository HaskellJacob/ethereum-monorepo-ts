import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Function/Function3/TypeClass'
import {Function2, Function2Mixin, Function2Symbols} from 'lib/Haskell/Type/Data/Function/Function2'

interface Function3Symbols {
  readonly Function3: unique symbol;
}
const Function3Symbols = {
  Function3: Symbol('Function3 T0 T1 T2'),
} as Function3Symbols;
let _ = Function3Symbols;
let _0 = Function2Symbols;

declare namespace Function3 {
  interface Class {
    [_.Function3]: true;
  }
  
  interface KindToHKT<T0, T1, T2>
  extends 
  Function2.KindToHKT<T0, (_: T1) => T2> {}
  type Kind = keyof KindToHKT<T.Any, T.Any, T.Any>;
  type HKT<Function3 extends Function3.Kind, T0, T1, T2> = KindToHKT<T0, T1, T2>[Function3];

  interface Template<Function3 extends Function3.Kind, T0, T1, T2>
  extends
  Function3.Class,
  Function2.Template<Function3, T0, (_: T1) => T2> {
    Function3: <TName extends keyof (typeof _)>(this: HKT<Function3, T0, T1, T2>, name: TName) => Template<Function3, T0, T1, T2>[(typeof _)[TName]];
    reduce: (this: HKT<Function3, T0, T1, T2>, arg: T0) => Function2<T1, T2>;
    flip: (this: HKT<Function3, T0, T1, T2>) => [new: HKT<Function3, T1, T0, T2>][0];
  }

  namespace Base {
    interface Template<Function3 extends Function3.Kind, T0, T1, T2>
    extends
    T.Object.Pick<Function3.Template<Function3, T0, T1, T2>, typeof _['Function3'] | typeof _0['fn']>,
    Function2.Template<Function3, T0, (_: T1) => T2>, Function2.Base.Template<Function3, T0, (_: T1) => T2> {
      newFunction3: <T0, T1, T2>(fn: (_: T0) => (_: T1) => T2) => HKT<Function3, T0, T1, T2>;
    }
  }
  interface Base<T0, T1, T2> extends Base.Template<Function3.Kind, T0, T1, T2> {}

  type Constructor = <T0 = T.Any, T1 = T.Any, T2 = T.Any>() => C.Class<Function3<T0, T1, T2>> & C.Class<{}, [fn: (_: T0) => (_: T1) => T2]>;
  interface Static {
    const: <T0, T1>() => Function3<T0, T1, T0>;
    flip: <T0, T1, T2>(_: Function3<T0, T1, T2>) => Function3<T1, T0, T2>;
  }
}
interface Function3<T0, T1, T2>
extends
Function3.Template<'Data.Function3', T0, T1, T2>, Function3.Base.Template<'Data.Function3', T0, T1, T2> {
}

let Function3Mixin = <T0 = T.Any, T1 = T.Any, T2 = T.Any>() => new C.Mixin<
  C.Class<Function3<T0, T1, T2>>,
  C.Class<Function3.Base<T0, T1, T2>>
>(() => {
  let Function3 = new C.Class<Function3<T0, T1, T2>>(
    function (this) {
      this[_.Function3] = true;
    }
  );
  Function3.prototype.Function3 = function (this, name) {
    return this[_[name]];
  };
  Function3.prototype.flip = function (this) {
    return this.newFunction3(b => a => (
      this.unwrap()(a)(b)
    ));
  };
  Function3.prototype.reduce = function (this, arg) {
    return new (Function2<T1, T2>())(this.apply(arg));
  };
  return Function3;
});

let Function3 = (function (): Function3.Constructor & Function3.Static {
  let Function3: Function3.Constructor = U.placeholder();
  let Function3Base = <T0, T1, T2>() => (function () {
    let Function3Base = (
      C.mix(Function2.Base<T0, (_: T1) => T2>())
      .with(Function2Mixin<T0, (_: T1) => T2>())
      .Class()
    ) as C.Class<Function3.Base<T0, T1, T2>, [fn: (_: T0) => (_: T1) => T2]>;
    Function3Base.prototype[_.Function3] = true;
    Function3Base.prototype.newFunction3 = <T0, T1, T2>(fn: (_: T0) => (_: T1) => T2) => new (Function3Alias<T0, T1, T2>())(fn);
    return Function3Base;
  })();
  Function3 = <T0, T1, T2>() => (function () {
    let Function3 = (
      C.mix(Function3Base<T0, T1, T2>())
      .with(Function3Mixin<T0, T1, T2>())
      .Class()
    );
    return Function3;
  })();
  let constAlias: Function3.Static['const'];
  constAlias = <T0, T1>() => (
    new (Function3Alias<T0, T1, T0>())(a => b => a)
  );
  let flip: Function3.Static['flip'];
  flip = a => a.flip();
  return P.Object.assign(Function3, {
    const: constAlias,
    flip,
  })
})();
let Function3Alias = Function3;

export {Function3, Function3Mixin, Function3Symbols}

declare module 'lib/Haskell/Type/Data/Function/Function3/Function3' {
  namespace Function3 {
    interface KindToHKT<T0, T1, T2> {
      ['Data.Function3']: Function3<T0, T1, T2>;
    }
  }
}
declare module 'lib/Haskell/Type/Data/Function/Function2/Function2' {
  namespace Function2 {
    interface KindToHKT<T0, T1> {
      ['Data.Function3']: Function3<T0, T.Function.Args<T1>[0], T.Function.Ret<T1>>;
    }
  }
}