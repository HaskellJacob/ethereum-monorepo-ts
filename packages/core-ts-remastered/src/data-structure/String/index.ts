import * as $ from 'lib/$'
import * as T from 'lib/type'
import {StringProxy as StringES5} from 'lib/data-structure/String/Proxy/impl'

/*
import Tag = $.Tag;
class StringKind extends Tag('StringKind') {
  [Tag.internalKey]?: 'StringKind';
}
*/

import HKT = StringES5.HKT;
import Kind = StringES5.Kind;

interface InternalKeys {
  readonly ES5: unique symbol;
}
const InternalKeys = {
  ES5: Symbol(),
} as InternalKeys;
let _ = InternalKeys;
type _ = typeof _;

interface String extends StringES5 {}
declare namespace String {
  interface BaseConstructor<String extends Kind = Kind> {
    String: true;
    new (...args: T.Any[]): T.Any;
    ES5: () => $.Class<HKT<String>>;
    setES5: (ES5: $.Class<HKT<String>>) => void;
    clone: () => BaseConstructor<String>;
  }
  interface Constructor extends BaseConstructor<'String'> {
    new (str: T.String): String;
    prototype: Omit<String, 'constructor'> & {
      constructor: Constructor;
    };
    [_.ES5]: $.Class<StringES5, [str: T.String]>;
    ES5: () => $.Class<StringES5, [str: T.String]>;
    setES5: (ES5: $.Class<StringES5, [str: T.String]>) => void; 
    clone: () => Constructor;
    toLowerCase: <TConstructor extends String.BaseConstructor>(_: TConstructor) => TConstructor;
    ignoreCharacter: (predicate: (char: T.String) => T.Bool) => <TConstructor extends String.BaseConstructor>(_: TConstructor) => TConstructor;
  }
  type Constructor_ = Constructor & {
    Base: BaseConstructor<'String'>;
  };
}

let StringBase: String.BaseConstructor<'String'>;
StringBase = class {
  static String: true = true;
  static ES5 = $.placeholder();
  static setES5 = $.placeholder();
  static clone = $.placeholder();
};

let String_: String.Constructor;
String_ = (function String() {
  interface StringES6 extends String {}
  class StringES6 extends StringBase {
    constructor(str: T.String) {
      super();
      return 0 ||
      new (StringES6.ES5())(str);
    }
    static [_.ES5]: String.Constructor[_['ES5']] = StringES5();
    static ES5: String.Constructor['ES5'] = (
      () =>
      StringES6[_.ES5]
    )
    static setES5: String.Constructor['setES5'] = (
      ES5 => {
        StringES6[_.ES5] = ES5;
      }
    );
    static clone: String.Constructor['clone'] = (
      () => {
        let ctor = String();
        ctor.setES5(StringES6.ES5().clone());
        return ctor;
      }
    );
    static toLowerCase: String.Constructor['toLowerCase'] = (
      ctor => {
        ctor.setES5(StringES5.toLowerCase()(ctor.clone().ES5()));
        return ctor;
      }
    );
    static ignoreCharacter: String.Constructor['ignoreCharacter'] = (
      predicate =>
      ctor => {
        ctor.setES5(StringES5.ignoreCharacter(predicate)(ctor.clone().ES5()));
        return ctor;
      }
    );
  }
  return StringES6 as typeof StringES6 & Function;
})();

let String: String.Constructor_;
String = $.T.Object.assign(
  String_, {
    Base: StringBase,
  }
);


export {String}
export default String;