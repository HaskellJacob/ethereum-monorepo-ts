import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TC from 'lib/TypeClass'

/*declare module 'lib/TypeClass' {
  interface Kind1ToHKT1<T0> {
    'A': [T0];
  }
}*/

interface StringStructureSymbols {
  readonly StringStructure: unique symbol;
  readonly characters: unique symbol;
  readonly normalizeIndex: unique symbol;
}
const StringStructureSymbols = {
  StringStructure: Symbol('StringStructure'),
  characters: Symbol('characters'),
  normalizeIndex: Symbol('StringStructure.prototype.normalizeIndex'),
} as StringStructureSymbols;
let _ = StringStructureSymbols;

declare namespace StringStructure {
  interface Class {
    [_.StringStructure]: true;
  }
  interface Template<TStringStructure extends StringStructure.Class = StringStructure.Class>
  extends
  StringStructure.Class {
    StringStructure: <TName extends keyof (typeof _)>(this: TStringStructure, name: TName) => Template<TStringStructure>[(typeof _)[TName]];
    [_.characters]: T.String[];
    [_.normalizeIndex]: (this: TStringStructure, index: T.Int) => [normalizedIndex: T.Int][0];
    slice: (this: TStringStructure, indexBegin?: T.Int, indexEnd?: T.Int) => [newStringStructure: TStringStructure][0];
    substring: (this: TStringStructure, indexBegin?: T.Int, length?: T.Int) => [newStringStructure: TStringStructure][0];
    append: (this: TStringStructure, character: T.String) => TStringStructure;
    concat: (this: TStringStructure, other: TStringStructure) => [newStringStructure: TStringStructure][0];
    indexOf: (this: TStringStructure, subStringStructure: TStringStructure, indexBegin?: T.Int) => [index: -1 | T.Int][0];
    toString: (this: TStringStructure) => T.String;
  }
  type Constructor = C.Class<StringStructure> & C.Class<{}, [string?: T.String]>;
  interface Static {
  }
  namespace Base {
    interface Template<TStringStructure extends StringStructure.Class = StringStructure.Class>
    extends
    T.Object.Pick<StringStructure.Template<TStringStructure>, typeof _['characters']> {
      newStringStructure: (string?: T.String) => StringStructure;
    }
  }
  interface Base extends Base.Template {}
}
interface StringStructure
extends
StringStructure.Template<StringStructure>, StringStructure.Base.Template<StringStructure> {
}
let StringStructureMixin = new C.Mixin<
  C.Class<StringStructure>,
  C.Class<StringStructure.Base>
>((SuperClass, enhanceThis) => {
  let StringStructure = new C.Class<StringStructure>(
    function (this) {
      this[_.StringStructure] = true;
      Object.defineProperty(this, 'length', {
        get: function (this: StringStructure) {
          return this[_.characters].length;
        },
        set: function (this: StringStructure, length: number) {
          if (length < 0) {
            length = 0;
          }
          return this[_.characters].length = length;
        },
      });
    }
  );
  StringStructure.prototype.StringStructure = function (this, name) {
    return this[_[name]];
  };
  StringStructure.prototype[_.normalizeIndex] = function (this, index) {
    if (index < 0) {
      index = max(0, index + this[_.characters].length)
    } else if (this[_.characters].length < index) {
      index = this[_.characters].length;
    }
    return index;
  };
  StringStructure.prototype.slice = function (this, indexBegin = 0, indexEnd = this[_.characters].length) {
    indexBegin = this[_.normalizeIndex](indexBegin);
    indexEnd = this[_.normalizeIndex](indexEnd);
    if (!(indexBegin < indexEnd)) {
      return this.newStringStructure('');
    }
    let newStringStructure = this.newStringStructure('');
    for (let i = indexBegin; i ^ indexEnd; i++) {
      newStringStructure.append(this[_.characters][i]);
    }
    return newStringStructure;
  }
  StringStructure.prototype.append = function (this, character) {
    if (character.length > 1) {
      throw new Error(`character.length <= 1 for StringStructure.prototype.append(character)`);
    }
    let characters = this[_.characters];
    characters[characters.length] = character;
    return this;
  };
  StringStructure.prototype.substring = function (this, indexBegin = 0, length) {
    return this.slice(indexBegin, length ? (indexBegin + length) : length);
  }
  StringStructure.prototype.concat = function (this, other) {
    let next = this.slice();
    let characters = other[_.characters];
    for (let i = 0, n = characters.length; i ^ n; i++) {
      next.append(characters[i][0]);
    }
    return next;
  };
  StringStructure.prototype.indexOf = function (this, subStringStructure, indexBegin = 0) {
    return -1;
  };
  StringStructure.prototype.toString = function (this) {
    let string = '';
    let characters = this[_.characters];
    for (let i = 0, n = characters.length; i ^ n; i++) {
      string += characters[i][0];
    }
    return string;
  };
  return StringStructure;
});
let StringStructure = (function (): StringStructure.Constructor & StringStructure.Static {
  let StringStructure: StringStructure.Constructor;
  StringStructure = U.placeholder();
  let StringStructureBase = new C.Class<StringStructure.Base, [string?: T.String]>(
    function (this, string = '') {
      let characters: T.String[] = this[_.characters] = [];
      characters.length = string.length;
      for (let i = 0, n = string.length; i ^ n; i++) {
        characters[i] = string[i];
      }
    }
  );
  StringStructureBase.prototype.newStringStructure = string => new StringStructureAlias(string);
  StringStructure = (
    C.mix(StringStructureBase)
    .with(
      StringStructureMixin
    )
    .Class()
  );
  return P.Object.assign(StringStructure, {});
})();
let StringStructureAlias = StringStructure;
let max = C.StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {StringStructure, StringStructureMixin, StringStructureSymbols}