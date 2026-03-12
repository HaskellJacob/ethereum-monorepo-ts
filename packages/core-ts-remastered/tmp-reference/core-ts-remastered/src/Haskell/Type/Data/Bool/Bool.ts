import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Cata} from 'lib/Haskell/Type/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Bool/TypeClass'

interface BoolSymbols {
  readonly Bool: unique symbol;
  readonly True: unique symbol;
  readonly False: unique symbol;
}
const BoolSymbols = {
  Bool: Symbol('Bool'),
  True: Symbol('Bool.True'),
  False: Symbol('Bool.False'),
} as BoolSymbols;
let _ = BoolSymbols;

declare namespace Bool {
  interface Class {
    [_.Bool]: true;
    [_.True]: T.Bool;
    [_.False]: T.Bool;
  }
  
  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<Bool extends Bool.Kind> = KindToHKT[Bool];

  interface Template<Bool extends Bool.Kind>
  extends
  Bool.Class {
    Bool: <TName extends keyof (typeof _)>(this: HKT<Bool>, name: TName) => Template<Bool>[(typeof _)[TName]];
    cata: <T0 = never, T1 = never, T2 = never>(this: HKT<Bool>, fs: Cata<{
      True: (thisArg: HKT<Bool>) => T0;
      False: (thisArg: HKT<Bool>) => T1;
      _: (thisArg: HKT<Bool>) => T2;
    }>) => T0 | T1 | T2;
    and: (this: HKT<Bool>, other: HKT<Bool>) => [new: HKT<Bool>][0];
    or: (this: HKT<Bool>, other: HKT<Bool>) => [new: HKT<Bool>][0];
    xor: (this: HKT<Bool>, other: HKT<Bool>) => [new: HKT<Bool>][0];
    not: (this: HKT<Bool>) => [new: HKT<Bool>][0];
  }

  namespace Base {
    interface Template<Bool extends Bool.Kind>
    extends
    T.Object.Pick<Bool.Template<Bool>, typeof _['True'] | typeof _['False']> {
      newTrue: () => HKT<Bool>;
      newFalse: () => HKT<Bool>;
    }
  }
  interface Base extends Base.Template<Bool.Kind> {}

  type Constructor = C.Class<Bool> & C.Class<{}, [type: 'True' | 'False']>;
  interface Static {
    Base: C.Class<Bool.Base, [type: 'True' | 'False']>;
    True: () => Bool;
    False: () => Bool;
    and: (_: Bool) => (_: Bool) => Bool;
    or: (_: Bool) => (_: Bool) => Bool;
    xor: (_: Bool) => (_: Bool) => Bool;
    not: (_: Bool) => Bool;
    TypeClass: typeof TypeClass;
  }
}
interface Bool 
extends
Bool.Template<'Data.Bool'>, Bool.Base.Template<'Data.Bool'> {
}

let BoolMixin = new C.Mixin<
  C.Class<Bool>,
  C.Class<Bool.Base>
>(() => {
  let Bool = new C.Class<Bool>(
    function (this) {
      this[_.Bool] = true;
    }
  );
  Bool.prototype.Bool = function (this, name) {
    return this[_[name]];
  };
  Bool.prototype.cata = function (this, fs) {
    type TFunctions = typeof fs;
    type TFunction = TFunctions[keyof TFunctions];
    let f: TFunction = undefined;
    if (this.Bool('True')) {
      f = fs['True'];
      if (f !== undefined) {
        return f(this);
      }
      f = fs['_'];
      if (f !== undefined) {
        return f(this);
      }
    }
    if (this.Bool('False')) {
      f = fs['False'];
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
  Bool.prototype.and = function (this, other) {
    return (
      this.cata({
        True: () => (
          other.cata({
            True: () => this.newTrue(),
            False: () => this.newFalse(),
          })
        ),
        False: () => this.newFalse(),
      })
    );
  };
  Bool.prototype.or = function (this, other) {
    return (
      this.cata({
        True: () => this.newTrue(),
        False: () => (
          other.cata({
            True: () => this.newTrue(),
            False: () => this.newFalse(),
          })
        ),
      })
    );
  };
  Bool.prototype.xor = function (this, other) {
    return (
      this.cata({
        True: () => (
          other.cata({
            True: () => this.newFalse(),
            False: () => this.newTrue(),
          })
        ),
        False: () => (
          other.cata({
            True: () => this.newTrue(),
            False: () => this.newFalse(),
          })
        ),
      })
    );
  };
  Bool.prototype.not = function (this) {
    return (
      this.cata({
        True: () => this.newFalse(),
        False: () => this.newTrue(),
      })
    );
  };
  return Bool;
});

let Bool = (function (): Bool.Constructor & Bool.Static {
  let Bool: Bool.Constructor = U.placeholder();
  let BoolBase = (function () {
    let BoolBase = new C.Class<Bool.Base, [type: 'True' | 'False']>(
      function (this, type) {
        if (type === 'True') {
          this[_.True] = true;
          this[_.False] = false;
        } else if (type === 'False') {
          this[_.True] = false;
          this[_.False] = true;
        } else {
          throw new Error();
        }
      }
    );
    BoolBase.prototype.newTrue = () => True();
    BoolBase.prototype.newFalse = () => False();
    return BoolBase;
  })();
  Bool = (
    C.mix(BoolBase)
    .with(BoolMixin)
    .Class()
  );
  let True: Bool.Static['True'];
  True = () => new BoolAlias('True');
  let False: Bool.Static['False'];
  False = () => new BoolAlias('False');
  let and: Bool.Static['and'];
  and = a => b => a.and(b);
  let or: Bool.Static['or'];
  or = a => b => a.or(b);
  let xor: Bool.Static['xor'];
  xor = a => b => a.xor(b);
  let not: Bool.Static['not'];
  not = a => a.not();
  return P.Object.assign(Bool, {
    Base: BoolBase,
    True,
    False,
    and,
    or,
    xor,
    not,
    TypeClass,
  })
})();
let BoolAlias = Bool;

export {Bool, BoolMixin, BoolSymbols}

declare module 'lib/Haskell/Type/Data/Bool/Bool' {
  namespace Bool {
    interface KindToHKT {
      ['Data.Bool']: Bool;
    }
  }
}