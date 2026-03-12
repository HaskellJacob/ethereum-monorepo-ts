import * as T from 'lib/type'
import * as $ from 'lib/$'
import {String, StringMixin} from 'lib/data-structure/String/impl'

declare namespace StringProxy {
  interface Template<
    String extends String.Kind
  > extends
  StringProxy.Template.Super<String>,
  StringProxy.Template.Mixin<String> {}

  namespace Template {
    interface Mixin<
      String extends String.Kind
    > {
      length: T.Int;
      [index: T.Int]: HKT<String>;
    }

    interface Super<
      String extends String.Kind
    > extends
    String.Template<String> {}
  }

  interface Constructor {
    (): $.Class<StringProxy, [str: T.String]>;
  }

  interface Class extends Constructor {
    toLowerCase: String.Class['toLowerCase'];
    ignoreCharacter: String.Class['ignoreCharacter'];
  }

  type HKT<String extends String.Kind> = String.HKT<String>;
  type Kind = String.Kind;
}

let StringProxyMixin = (
  <String extends String.Kind>() =>
  new $.Mixin<StringProxy.Template.Mixin<String>, StringProxy.Template.Super<String>>(
    new $.Class(function (this) {
      let instance = this;
      Object.defineProperty(instance, 'length', {
        get: function (this: HKT<String>) {
          return this.String('_')('str').length;
        },
        /*
        set: function (this: HKT<String>, length: number) {
          if (length < 0) {
            length = 0;
          }
          return this.String('_')('str').length = length;
        },
        */
      });
      instance = instance.middleware(instance as HKT<String>) as typeof instance;
      instance = new Proxy(instance, {
        get: (target, prop) => {
          let index: T.Int;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            return target.newString(target.String('_')('str')[index]);
          }
          return target[prop];
        },
        set: (target, prop, value) => {
          let index: T.Int;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            target.transplant(target.replaceAt(index)(value));
            return true;
          }
          target[prop] = value;
          return true;
        }
      });
      return instance;
    }),
    StringProxy => {
      return StringProxy;
    }
  )
);

let StringProxy = (function (): StringProxy.Class {
  type String = 'StringProxy';
  let StringProxy: StringProxy.Constructor;
  StringProxy = (
    ():
    $.Class<StringProxy, [str: T.String]> =>
    $.applyL(String.Super<String>())
    ($.applyR(_ => StringMixin<String>()(_)))
    ($.applyR(_ => StringProxyMixin<String>()(_)))
    (_ => _)
  );
  return 0 ||
  $.T.Object.assign(
    StringProxy,
    $.create<{[K in keyof StringProxy.Class]: StringProxy.Class[K]}>({
      toLowerCase: String.toLowerCase,
      ignoreCharacter: String.ignoreCharacter,
    })
  );
})();

interface StringProxy
extends
StringProxy.Template<'StringProxy'> {}

export {
  StringProxy,
  StringProxyMixin,
}
export default StringProxy;

import HKT = String.HKT;

declare module 'lib/data-structure/String/impl' {
  namespace String  {
    interface KindToHKT {
      'StringProxy': StringProxy;
    }
  }
}