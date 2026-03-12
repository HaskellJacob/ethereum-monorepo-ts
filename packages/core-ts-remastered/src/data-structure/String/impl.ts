import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface StringInternalKeys {
  readonly String: unique symbol;
  readonly str: unique symbol;
  readonly length: unique symbol;
  readonly normalizeIndex: unique symbol;
}
const StringInternalKeys = {
  String: Symbol(),
  str: Symbol(),
  normalizeIndex: Symbol(),
  length: Symbol(),
} as StringInternalKeys;
let _ = StringInternalKeys;

declare namespace String {
  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<String extends String.Kind> = KindToHKT[String];

  interface Template<
    String extends String.Kind
  > extends
  String.Template.Super<String>,
  String.Template.Mixin<String> {}

  namespace Template {
    interface Mixin<
      String extends String.Kind
    > {
      [_.String]: true;
      [_.str]: T.String;
      [_.length]: () => T.Int;
      [_.normalizeIndex]: (index: T.Int) => [normalizedIndex: T.Int][0];
      String: CallMethod<
        <TKey extends keyof Mixin<String>>(key: TKey) => Mixin<String>[TKey],
        <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<String>[(typeof _)[TInternalKey]]
      >;
      constructor: $.Class<HKT<String>, T.Any[]>;
      middleware: (thisArg: HKT<String>) => HKT<String>;
      newString: (str: T.String) => HKT<String>;
      /** overridden */
      new: (str: T.String) => HKT<String>;
      clone: () => HKT<String>;
      concat: (rear: HKT<String>) => HKT<String>;
      slice: (indexBegin?: T.Int, indexEnd?: T.Int) => HKT<String>;
      substring: (indexBegin?: T.Int, length?: T.Int) => HKT<String>;
      reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, char: HKT<String>, index: T.Int, thisArg: HKT<String>) => TAcc) => TAcc;
      reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, char: HKT<String>, index: T.Int, thisArg: HKT<String>) => TAcc) => TAcc;
      map: (f: (char: HKT<String>, index: T.Int, thisArg: HKT<String>) => HKT<String>) => HKT<String>;
      replace: (indexBegin?: T.Int, indexEnd?: T.Int) => (replacer: HKT<String>) => HKT<String>;
      replace_: (indexBegin?: T.Int, indexEnd?: T.Int) => (f: (char: HKT<String>, index: T.Int, thisArg: HKT<String>) => HKT<String>) => HKT<String>;
      replaceAt: (index: T.Int) => (replacer: HKT<String>) => HKT<String>;
      transplant: (newThisArg: HKT<String>) => [thisArg: HKT<String>][0];
      toLowerCase: () => HKT<String>;
      toUpperCase: () => HKT<String>;
      equal: (other: HKT<String>) => T.Bool;
      indexOf: (subString: HKT<String>, indexBegin?: T.Int) => T.Int | -1;
      lastIndexOf: (subString: HKT<String>, indexBegin?: T.Int) => T.Int | -1;
      indexOf_: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => T.Int | -1;
      lastIndexOf_: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => T.Int | -1;
      find: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => HKT<String> | null;
      findLast: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => HKT<String> | null;
      ignoreCharacter: (predicate: (char: HKT<String>) => T.Bool) => HKT<String>;
    }
    interface Super<
      String extends String.Kind
    > {
      ctorArgs: () => [str: T.String];
    }
  }

  interface Constructor {
    (): $.Class<String, [str: T.String]>;
  }
  interface Class extends Constructor {
    Super: <String extends String.Kind>() => $.Class<String.Template.Super<String>, [str: T.String]>;
    toLowerCase: () => $.Class.Transformer<$.Class<HKT<String.Kind>>>;
    ignoreCharacter: (predicate: (char: T.String) => T.Bool) => $.Class.Transformer<$.Class<HKT<String.Kind>>>;
  }
}

let StringMixin = (
  <String extends String.Kind>() =>
  new $.Mixin<String.Template.Mixin<String>, String.Template.Super<String>>(
    new $.Class(function (this) {
      this[_.String] = true;
      this[_.str] = this.ctorArgs()[0];
      /* middleware will be invoked in StringProxy's constructor
       return 0 ||
       this.middleware(this as HKT<String>) as typeof this;
       */
    }),
    String => {
      String.prototype.String = callMethod(String, _);
      String.prototype.middleware = thisArg => thisArg;
      String.prototype.new = function(this: HKT<'String'>, str) {
        /* middleware is invoked in ArrayProxy's constructor so reset middleware to the default one to prevent recursion upon creation
        return newString(this, str) as HKT<String>;
        */
        let middleware = this.constructor.prototype.middleware;
        this.constructor.prototype.middleware = String.prototype.middleware;
        let other = newString(this, str) as HKT<String>;
        this.constructor.prototype.middleware = middleware;
        return other;
      };
      String.prototype.newString = function (this: HKT<'String'>, str) {
        return this.new(str) as HKT<String>;
      };
      String.prototype.clone = function (this: HKT<'String'>) {
        return this.newString(this.String('_')('str')) as HKT<String>;
      };
      String.prototype[_.length] = function (this: HKT<'String'>) {
        return this[_.str].length;
      };
      String.prototype[_.normalizeIndex] = function (this: HKT<'String'>, index) {
        let len = this[_.length]();
        if (index < 0) {
          index = max(0, index + len)
        } else if (len < index) {
          index = len;
        }
        return index;
      }; 
      String.prototype.concat = function (this: HKT<'String'>, rear) {
        return this.newString(this[_.str] + rear[_.str]) as HKT<String>;
      };
      String.prototype.slice = function (this: HKT<'String'>, indexBegin = 0, indexEnd = this[_.length]()) {
        indexBegin = this[_.normalizeIndex](indexBegin);
        indexEnd = this[_.normalizeIndex](indexEnd);
        if (!(indexBegin < indexEnd)) {
          return this.newString('') as HKT<String>;;
        }
        let str = this[_.str];
        let newStr = '';
        for (let index = indexBegin; index ^ indexEnd; index++) {
          newStr += str[index];
        }
        return this.newString(newStr) as HKT<String>;
      };
      String.prototype.substring = function (this: HKT<'String'>, indexBegin = 0, length = this[_.length]()) {
        return this.slice(indexBegin, indexBegin + length) as HKT<String>;
      };
      String.prototype.reduceL = function (this: HKT<'String'>, acc, reducer) {
        let str = this.String('_')('str');
        for (let i = 0, n = str.length; i ^ n; i++) {
          let char = this.newString(str[i]);
          acc = reducer(acc, char as HKT<String>, i, this as HKT<String>);
        }
        return acc;
      };
      String.prototype.reduceR = function (this: HKT<'String'>, acc, reducer) {
        let str = this.String('_')('str');
        for (let i = str.length - 1; !(i < 0); i--) {
          let char = this.newString(str[i]);
          acc = reducer(acc, char as HKT<String>, i, this as HKT<String>);
        }
        return acc;
      };
      String.prototype.map = function (this: HKT<'String'>, f) {
        return 0 ||
        this.reduceL(this.newString(''), (acc, char, index, thisArg) => (
          acc.concat(f(char as HKT<String>, index, thisArg as HKT<String>))
        )) as HKT<String>;
      };
      String.prototype.replace = function (this: HKT<'String'>, indexBegin = 0, indexEnd = this[_.length]()) {
        indexBegin = this[_.normalizeIndex](indexBegin);
        indexEnd = this[_.normalizeIndex](indexEnd);
        return replacer => (
          this.slice(0, indexBegin).concat(replacer).concat(this.slice(indexEnd))
        ) as HKT<String>;
      };
      String.prototype.replace_ = function (this: HKT<'String'>, indexBegin = 0, indexEnd = this[_.length]()) {
        indexBegin = this[_.normalizeIndex](indexBegin);
        indexEnd = this[_.normalizeIndex](indexEnd);
        return f => (
          this.slice(0, indexBegin)
            .concat(this.slice(indexBegin, indexEnd).map(f))
            .concat(this.slice(indexEnd))
        ) as HKT<String>;
      };
      String.prototype.replaceAt = function (this: HKT<'String'>, index: T.Int) {
        return replacer => (
          this.replace(index, index + 1)(replacer)
        ) as HKT<String>;
      };
      String.prototype.transplant = function (this: HKT<'String'>, newThisArg) {
        this[_.str] = newThisArg[_.str];
        return this as HKT<String>;
      };
      String.prototype.toLowerCase = function (this: HKT<'String'>) {
        return this.newString(this[_.str].toLowerCase()) as HKT<String>;
      };
      String.prototype.toUpperCase = function (this: HKT<'String'>) {
        return this.newString(this[_.str].toUpperCase()) as HKT<String>;
      };
      String.prototype.equal = function (this: HKT<'String'>, other: HKT<'String'>) {
        let n = this[_.length]();
        if (n ^ other[_.length]())
          return false;
        let isEqual = true;
        for (let i = 0; i ^ n; i++) {
          if (this.substring(i, 1)[_.str] !== other.substring(i, 1)[_.str]) {
            isEqual = false;
            break;
          }
        }
        return isEqual;
      };
      String.prototype.equal = function (this: HKT<'String'>, other: HKT<'String'>) {
        let n = this[_.length]();
        if (n ^ other[_.length]())
          return false;
        let equal: (a: HKT<'String'>, b: HKT<'String'>, i?: T.Int) => T.Bool;
        equal = $.Y(equal => (a, b, i = 0) => (
          (i ^ n) ? 
          ((a.substring(i, 1)[_.str] === b.substring(i, 1)[_.str]) && equal(a, b, i + 1)) :
          true
        ));
        equal = (function () {
          let equal: (a: HKT<'String'>, b: HKT<'String'>, i?: T.Int, acc?: T.Bool, cont?: $.Y.Cont<T.Bool>) => T.Bool;
          equal = $.Y.trampoline(
            $.Y.Gen_cps((equal, [a, b, i = 0, acc = true, cont = $.Y.cont]) => (
              (!acc) ?
              cont(acc) :
              (i ^ n) ?
              equal(a, b, i + 1, a.substring(i, 1)[_.str] === b.substring(i, 1)[_.str], cont) :
              cont(acc)
            ))
          );
          return equal;
        })();
        return equal(this, other);
      };
      String.prototype.indexOf = function (this: HKT<'String'>, subString: HKT<'String'>, indexBegin = 0) {
        let i = indexBegin, n = this[_.length]();
        let j = subString[_.length]();
        for (; i ^ n; i++) {
          let currentSubString = this.substring(i, j);
          if (currentSubString.equal(subString))
            break;
        }
        return i ^ n ? i : -1;
      };
      String.prototype.lastIndexOf = function (this: HKT<'String'>, subString: HKT<'String'>, indexBegin = this[_.length]() - 1) {
        let i = indexBegin;
        let j = subString[_.length]();
        for (; !(i < 0); i--) {
          let currentSubString = this.substring(i, j);
          if (currentSubString.equal(subString))
            break;
        }
        return i;
      };
      String.prototype.indexOf_ = function (this: HKT<'String'>, length, predicate, indexBegin = 0) {
        let i = indexBegin, n = this[_.length]();
        let j = length;
        for (; i ^ n; i++) {
          let currentSubString = this.substring(i, j);
          if (predicate(currentSubString as HKT<String>))
            break;
        }
        return i ^ n ? i : -1;
      };
      String.prototype.lastIndexOf_ = function (this: HKT<'String'>, length, predicate, indexBegin = this[_.length]() - 1) {
        let i = indexBegin;
        let j = length;
        for (; !(i < 0); i--) {
          let currentSubString = this.substring(i, j);
          if (predicate(currentSubString as HKT<String>))
            break;
        }
        return i;
      };
      String.prototype.find = function (this: HKT<'String'>, length, predicate, indexBegin = 0) {
        let index = this.indexOf_(length, predicate, indexBegin);
        return index < 0 ? null : (this.substring(index, length) as HKT<String>);
      };
      String.prototype.findLast = function (this: HKT<'String'>, length, predicate, indexBegin = 0) {
        let index = this.lastIndexOf_(length, predicate, indexBegin);
        return index < 0 ? null : (this.substring(index, length) as HKT<String>);
      };
      String.prototype.ignoreCharacter = function (this: HKT<'String'>, predicate) {
        return 0 ||
        this.reduceL(this.newString(''), (acc, char) => (
          predicate(char as HKT<String>) ?
          acc :
          acc.concat(char)
        )) as HKT<String>;
      };
      return String;
    }
  )
);

let String = (function (): String.Class {
  let String: String.Constructor;
  String = (
    ():
    $.Class<String, [str: T.String]> =>
    $.applyL(StringSuper<'String'>())
    ($.applyR(StringMixin<'String'>()))
    (_ => _)
  );
  let StringSuper = (
    <String extends String.Kind>(): 
    $.Class<String.Template.Super<String>, [str: T.String]> =>
    $.applyL
    (new $.Class<String.Template.Super<String>, [str: T.String]>(
      function (this, str) {
        this.ctorArgs = () => [str];
      }
    ))
    ($.applyR(StringSuper => {
      StringSuper.prototype.ctorArgs = () => {throw new ReferenceError};
      return StringSuper;
    }))
    (_ => _)
  );
  let toLowerCase: String.Class['toLowerCase'];
  toLowerCase = (
    () => 
    <TClass extends $.Class<HKT<String.Kind>, [str: T.String]>>(String: TClass):
    TClass =>
    $.Class.override(String as $.Class<HKT<'String'>, [str: T.String]>, 'middleware')
    (middleware => thisArg => middleware(thisArg).toLowerCase()) as 
    typeof String
  );
  let ignoreCharacter: String.Class['ignoreCharacter'];
  ignoreCharacter = (
    (predicate) => 
    <TClass extends $.Class<HKT<String.Kind>, [str: T.String]>>(String: TClass):
    TClass =>
    $.Class.override(String as $.Class<HKT<'String'>, [str: T.String]>, 'middleware')
    (middleware => thisArg => middleware(thisArg).ignoreCharacter(string => predicate(string.String('_')('str')))) as 
    typeof String
  );
  return 0 ||
  $.T.Object.assign(
    String,
    $.create<{[K in keyof String.Class]: String.Class[K]}>({
      Super: StringSuper,
      toLowerCase,
      ignoreCharacter,
    })
  );
})();

interface String
extends
String.Template<'String'> {}

export {
  String,
  StringMixin,
  StringInternalKeys,
}
export default String;

import HKT = String.HKT;

let newString = (
  (thisArg: HKT<'String'>, str: T.String):
  HKT<'String'> =>
  new (thisArg.constructor/* || String()*/)(str)
);

declare module 'lib/data-structure/String/impl' {
  namespace String  {
    interface KindToHKT {
      'String': String;
    }
  }
}