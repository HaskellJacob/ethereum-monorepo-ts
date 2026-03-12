import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Cata} from 'lib/Haskell/Type/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Maybe/TypeClass'

interface MaybeSymbols {
  readonly Maybe: unique symbol;
  readonly Just: unique symbol;
  readonly Nothing: unique symbol;
  readonly value: unique symbol;
}
const MaybeSymbols = {
  Maybe: Symbol('T0 -> Maybe T0'),
  Just: Symbol('T0 -> Maybe.Just T0'),
  Nothing: Symbol('Maybe.Nothing never'),
  value: Symbol('Maybe.prototype.value'),
} as MaybeSymbols;
let _ = MaybeSymbols;

declare namespace Maybe {
  interface Class {
    [_.Maybe]: true;
    [_.Just]: T.Bool;
    [_.Nothing]: T.Bool;
  }

  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Maybe extends Maybe.Kind, T0> = KindToHKT<T0>[Maybe];

  interface Template<Maybe extends Maybe.Kind, T0>
  extends 
  Maybe.Class {
    Maybe: <TName extends keyof (typeof _)>(this: HKT<Maybe, T0>, name: TName) => Template<Maybe, T0>[(typeof _)[TName]];
    [_.value]: T0;
    cata: <T1 = never, T2 = never, T3 = never>(this: HKT<Maybe, T0>, fs: Cata<{
      Just: (value: T0, thisArg: HKT<Maybe, T0>) => T1;
      Nothing: (thisArg: HKT<Maybe, T0>) => T2;
      _: (thisArg: HKT<Maybe, T0>) => T3;
    }>) => T1 | T2 | T3;
    map: <T1>(this: HKT<Maybe, T0>, f: (value: T0) => T1) => HKT<Maybe, T1>;
  }
  namespace Base {
    interface Template<Maybe extends Maybe.Kind, T0>
    extends 
    T.Object.Pick<Maybe.Template<Maybe, T0>, typeof _['value'] | typeof _['Just'] | typeof _['Nothing']> {
      newJust: <T1>(value: T1) => HKT<Maybe, T1>;
      newNothing: <T1 = never>() => HKT<Maybe, T1>;
    }
  }
  interface Base<T0> extends Base.Template<Maybe.Kind, T0> {}
  
  type Constructor = <T0>() => C.Class<Maybe<T0>> & C.Class<{}, [type: 'Just' | 'Nothing', value: T0]>;
  interface Static {
    Just: <T0>(value: T0) => HKT<Maybe.Kind, T0>;
    Nothing: <T0 = never>() => HKT<Maybe.Kind, T0>;
    TypeClass: typeof TypeClass;
  }
}
interface Maybe<T0> 
extends 
Maybe.Template<'Data.Maybe', T0>, Maybe.Base.Template<'Data.Maybe', T0> {
}
let MaybeMixin = <T0>() => new C.Mixin<
  C.Class<Maybe<T0>>,
  C.Class<Maybe.Base<T0>>
>(() => {
  let Maybe = new C.Class<Maybe<T0>>(
    function (this) {
      this[_.Maybe] = true;
    }
  )
  Maybe.prototype.Maybe = function (this, name) {
    return this[_[name]];
  };
  Maybe.prototype.cata = function (this, fs) {
    type TFunctions = typeof fs;
    type TFunction = TFunctions[keyof TFunctions];
    let f: TFunction = undefined;
    if (this.Maybe('Just')) {
      f = fs['Just'];
      if (f !== undefined) {
        return f(this.Maybe('value'), this);
      }
      f = fs['_'];
      if (f !== undefined) {
        return f(this);
      }
    }
    if (this.Maybe('Nothing')) {
      f = fs['Nothing'];
      if (f !== undefined) {
        return f(this);
      }
      f = fs['_'];
      if (f !== undefined) {
        return f(this);
      }
    }
    throw new Error();
  };
  Maybe.prototype.map = function (this, f) {
    type T1 = T.Function.Ret<typeof f>;
    return (
      this.cata({
        Just: value => this.newJust(f(value)),
        Nothing: () => this.newNothing<T1>(),
      })
    );
  };
  return Maybe;
});
let Maybe = (function (): Maybe.Constructor & Maybe.Static {
  let Maybe: Maybe.Constructor;
  Maybe = U.placeholder();
  let MaybeBase = <T0>() => (function () {
    let MaybeBase = new C.Class<Maybe.Base<T0>, [type: 'Just' | 'Nothing', value: T0]>(
      function (this, type, value) {
        if (type === 'Just') {
          this[_.Just] = true;
          this[_.Nothing] = false;
          this[_.value] = value;
        } else if (type === 'Nothing') {
          this[_.Just] = false;
          this[_.Nothing] = true;
        }
      }
    );
    MaybeBase.prototype.newJust = Just;
    MaybeBase.prototype.newNothing = Nothing;
    return MaybeBase;
  })();
  Maybe = <T0>() => (function () {
    let Maybe = (
      C.mix(MaybeBase<T0>())
      .with(
        MaybeMixin<T0>()
      )
      .Class()
    );
    return Maybe;
  })();
  let Just: Maybe.Static['Just'];
  Just = value => new (MaybeAlias<typeof value>())('Just', value);
  let Nothing: Maybe.Static['Nothing'];
  Nothing = <T0>() => new (MaybeAlias<T0>())('Nothing', U.placeholder());
  return P.Object.assign(Maybe, {
    Just,
    Nothing,
    TypeClass,
  });
})();
let MaybeAlias = Maybe;

export {Maybe, MaybeMixin, MaybeSymbols}

declare module 'lib/Haskell/Type/Data/Maybe/Maybe' {
  namespace Maybe {
    interface KindToHKT<T0> {
      ['Data.Maybe']: Maybe<T0>;
    }
  }
}