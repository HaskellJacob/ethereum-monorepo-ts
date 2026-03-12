import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/String/TypeClass'

interface StringSymbols {
  readonly String: unique symbol;
  readonly string: unique symbol;
}
const StringSymbols = {
  String: Symbol('String'),
  string: Symbol('string'),
} as StringSymbols;
let _ = StringSymbols;

declare namespace String {
  interface Class {
    [_.String]: true;
  }

  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<String extends String.Kind> = KindToHKT[String];

  interface Template<String extends String.Kind>
  extends
  String.Class {
    String: <TName extends keyof (typeof _)>(this: HKT<String>, name: TName) => Template<String>[(typeof _)[TName]];
    [_.string]: T.String;
    toString: (this: HKT<String>) => T.String;
    concat: (this: HKT<String>, other: HKT<String>) => [new: HKT<String>][0];
  }
  namespace Base {
    interface Template<String extends String.Kind>
    extends
    T.Object.Pick<String.Template<String>, typeof _['string']> {
      newString: (string: T.String) => HKT<String>;
    }
  }
  interface Base extends Base.Template<String.Kind> {}

  type Constructor = C.Class<String> & C.Class<{}, [string?: T.String]>;
  interface Static {
    Base: C.Class<String.Base, [string?: T.String]>;
    TypeClass: typeof TypeClass;
  }
}
interface String
extends
String.Template<'Data.String'>, String.Base.Template<'Data.String'> {
}
let StringMixin = new C.Mixin<
  C.Class<String>,
  C.Class<String.Base>
>(() => {
  let String = new C.Class<String>(
    function (this) {
      this[_.String] = true;
    }
  );
  String.prototype.String = function (this, name) {
    return this[_[name]];
  };
  String.prototype.toString = function (this) {
    return this[_.string];
  };
  String.prototype.concat = function (this, other) {
    return this.newString(`${this.toString()}${other.toString()}`);
  };
  return String;
});
let String = (function (): String.Constructor & String.Static {
  let String: String.Constructor = U.placeholder();
  let StringBase = (function () {
    let StringBase = new C.Class<String.Base, [string?: T.String]>(
      function (this, string = '') {
        this[_.string] = string;
      }
    );
    StringBase.prototype.newString = string => new StringAlias(string);
    return StringBase;
  })();
  String = (
    C.mix(StringBase)
    .with(
      StringMixin
    )
    .Class()
  );
  return P.Object.assign(String, {
    Base: StringBase,
    TypeClass,
  });
})();
let StringAlias = String;

export {String, StringMixin, StringSymbols}

declare module 'lib/Haskell/Type/Data/String/String' {
  namespace String {
    interface KindToHKT {
      ['Data.String']: String;
    }
  }
}