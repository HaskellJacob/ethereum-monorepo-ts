import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Function/Function2/TypeClass'

interface Function2Symbols {
  readonly Function2: unique symbol;
  readonly fn: unique symbol;
}
const Function2Symbols = {
  Function2: Symbol('Function2 T0 T1'),
  fn: Symbol('Function2.prototype.fn'),
} as Function2Symbols;
let _ = Function2Symbols;

declare namespace Function2 {
  interface Class {
    [_.Function2]: true;
  }
  
  interface KindToHKT<T0, T1> {}
  type Kind = keyof KindToHKT<T.Any, T.Any>;
  type HKT<Function2 extends Function2.Kind, T0, T1> = KindToHKT<T0, T1>[Function2];

  interface Template<Function2 extends Function2.Kind, T0, T1>
  extends
  Function2.Class {
    Function2: <TName extends keyof (typeof _)>(this: HKT<Function2, T0, T1>, name: TName) => Template<Function2, T0, T1>[(typeof _)[TName]];
    [_.fn]: (_: T0) => T1;
    unwrap: (this: HKT<Function2, T0, T1>) => (_: T0) => T1;
    apply: (this: HKT<Function2, T0, T1>, arg: T0) => T1;
    compose: <T2>(this: HKT<Function2, T0, T1>, rhs: HKT<Function2, T2, T0>) => [new: HKT<Function2, T2, T1>][0];
    ['(.)']: this['compose'];
  }

  namespace Base {
    interface Template<Function2 extends Function2.Kind, T0, T1>
    extends
    T.Object.Pick<Function2.Template<Function2, T0, T1>, typeof _['Function2'] | typeof _['fn']> {
      newFunction2: <T0, T1>(fn: (_: T0) => T1) => HKT<Function2, T0, T1>;
    }
  }
  interface Base<T0, T1> extends Base.Template<Function2.Kind, T0, T1> {}

  type Constructor = <T0 = T.Any, T1 = T.Any>() => C.Class<Function2<T0, T1>> & C.Class<{}, [fn: (_: T0) => T1]>;
  interface Static {
    Base: <T0, T1>() => C.Class<Function2.Base<T0, T1>, [fn: (_: T0) => T1]>;
    compose: <T1, T2>(_: Function2<T1, T2>) => <T0>(_: Function2<T0, T1>) => Function2<T0, T2>;
    TypeClass: typeof TypeClass;
  }
}
interface Function2<T0, T1>
extends
Function2.Template<'Data.Function2', T0, T1>, Function2.Base.Template<'Data.Function2', T0, T1> {
}

let Function2Mixin = <T0 = T.Any, T1 = T.Any>() => new C.Mixin<
  C.Class<Function2<T0, T1>>,
  C.Class<Function2.Base<T0, T1>>
>(() => {
  let Function2 = new C.Class<Function2<T0, T1>>(
    function (this) {
      this[_.Function2] = true;
    }
  );
  Function2.prototype.Function2 = function (this, name) {
    return this[_[name]];
  };
  Function2.prototype.unwrap = function (this) {
    return this.Function2('fn');
  };
  Function2.prototype.apply = function (this, arg) {
    return this.unwrap()(arg);
  };
  Function2.prototype.compose = function (this, rhs) {
    return this.newFunction2(_ => (
      U.apply(_)
      (U.apply_(_ => rhs.unwrap()(_)))
      (U.apply_(_ => this.unwrap()(_)))
      (_ => _)
    ));
  };
  Function2.prototype['(.)'] = function (this, rhs) {
    return this.compose(rhs);
  };
  return Function2;
});

let Function2 = (function (): Function2.Constructor & Function2.Static {
  let Function2: Function2.Constructor = U.placeholder();
  let Function2Base = <T0, T1>() => (function () {
    let Function2Base = new C.Class<Function2.Base<T0, T1>, [fn: (_: T0) => T1]>(
      function (this, fn) {
        this[_.Function2] = true;
        this[_.fn] = fn;
      }
    );
    Function2Base.prototype.newFunction2 = <T0, T1>(fn: (_: T0) => T1) => new (Function2Alias<T0, T1>())(fn);
    return Function2Base;
  })();
  Function2 = <T0, T1>() => (function () {
    let Function2 = (
      C.mix(Function2Base<T0, T1>())
      .with(Function2Mixin<T0, T1>())
      .Class()
    );
    return Function2;
  })();
  let compose: Function2.Static['compose'];
  compose = fBC => fAB => fBC.compose(fAB);
  return P.Object.assign(Function2, {
    Base: Function2Base,
    compose,
    TypeClass,
  })
})();
let Function2Alias = Function2;

export {Function2, Function2Mixin, Function2Symbols}

declare module 'lib/Haskell/Type/Data/Function/Function2/Function2' {
  namespace Function2 {
    interface KindToHKT<T0, T1> {
      ['Data.Function2']: Function2<T0, T1>;
    }
  }
}