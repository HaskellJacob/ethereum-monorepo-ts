import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {String, StringMixin, StringSymbols} from 'lib/Haskell/Type/Data/String'
import * as TypeClass from 'lib/Haskell/Type/Data/UnionString/TypeClass'

interface UnionStringSymbols {
  readonly UnionString: unique symbol;
}
const UnionStringSymbols = {
  UnionString: Symbol('TUnion -> UnionString TUnion'),
} as UnionStringSymbols;
let _ = UnionStringSymbols;

declare namespace UnionString {
  interface Class
  extends
  String.Class {
    [_.UnionString]: true;
  }
  
  interface KindToHKT<TUnion extends T.String>
  extends
  String.KindToHKT {}
  type Kind = keyof KindToHKT<T.String>;
  type HKT<UnionString extends UnionString.Kind, TUnion extends T.String> = KindToHKT<TUnion>[UnionString];
  
  interface Template<UnionString extends UnionString.Kind, TUnion extends T.String>
  extends
  UnionString.Class,
  String.Template<UnionString> {
    UnionString: <TName extends keyof (typeof _)>(this: HKT<UnionString, TUnion>, name: TName) => Template<UnionString, TUnion>[(typeof _)[TName]];
    cata: (
      <TFunctions extends T.Object.Record<TUnion, T.Function<[]>>>
      (this: HKT<UnionString, TUnion>, fs: TFunctions) => 
      {
        [K in TUnion]: T.Function.Ret<TFunctions[K]>;
      }[TUnion]
    );
  }
  
  namespace Base {
    interface Template<UnionString extends UnionString.Kind, TUnion extends T.String>
    extends
    T.Object.Pick<UnionString.Template<UnionString, TUnion>, typeof _['UnionString']>,
    String.Template<UnionString>, String.Base.Template<UnionString> {
      newUnionString: <TUnion extends T.String>(string: TUnion) => HKT<UnionString, TUnion>;
    }
  }
  interface Base<TUnion extends T.String> extends Base.Template<UnionString.Kind, TUnion> {}

  type Constructor = <TUnion extends T.String>() => C.Class<UnionString<TUnion>> & C.Class<{}, [string: TUnion]>;
  interface Static {
    TypeClass: typeof TypeClass;
  }
}
interface UnionString<TUnion extends T.String = T.String>
extends
UnionString.Template<'Data.UnionString', TUnion>, UnionString.Base.Template<'Data.UnionString', TUnion> {}

let UnionStringMixin = <TUnion extends T.String>() => (
  new C.Mixin<
    C.Class<UnionString<TUnion>>,
    C.Class<UnionString.Base<TUnion>>
  >(() => {
    let UnionString = new C.Class<UnionString<TUnion>>(
      function (this) {}
    );
    UnionString.prototype.UnionString = function (this, name) {
      return this[_[name]];
    };
    UnionString.prototype.cata = function (this, fs) {
      let string = this.String('string');
      if (string in fs) {
        return fs[string as TUnion]();
      }
      throw new Error();
    };
    return UnionString
  })
);

let UnionString = (function (): UnionString.Constructor & UnionString.Static {
  let UnionString: UnionString.Constructor = U.placeholder();
  let UnionStringBase = <TUnion extends T.String>() => (function () {
    let UnionStringBase = (
      C.mix(String.Base)
      .with(StringMixin)
      .Class()
    ) as C.Class<UnionString.Base<TUnion>, [string: TUnion]>;
    UnionStringBase.prototype[_.UnionString] = true;
    UnionStringBase.prototype.newUnionString = string => new (UnionStringAlias<typeof string>())(string);
    return UnionStringBase;
  })();
  UnionString = <TUnion extends T.String>() => (function () {
    let UnionString = (
      C.mix(UnionStringBase<TUnion>())
      .with(UnionStringMixin<TUnion>())
      .Class()
    );
    return UnionString;
  })();
  return P.Object.assign(UnionString, {
    TypeClass,
  });
})();
let UnionStringAlias = UnionString;

export {UnionString, UnionStringMixin, UnionStringSymbols}

declare module 'lib/Haskell/Type/Data/String/String' {
  namespace String {
    interface KindToHKT {
      ['Data.UnionString']: UnionString;
    }
  }
}
declare module 'lib/Haskell/Type/Data/UnionString/UnionString' {
  namespace UnionString {
    interface KindToHKT<TUnion extends T.String> {
      ['Data.UnionString']: UnionString<TUnion>;
    }
  }
}