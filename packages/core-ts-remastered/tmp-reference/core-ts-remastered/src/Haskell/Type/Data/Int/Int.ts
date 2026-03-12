import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Int/TypeClass'

interface IntSymbols {
  readonly Int: unique symbol;
  readonly number: unique symbol;
}
const IntSymbols = {
  Int: Symbol('Int'),
  number: Symbol('Int.prototype.number'),
} as IntSymbols;
let _ = IntSymbols;

declare namespace Int {
  interface Class {
    [_.Int]: true;
  }

  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<Int extends Int.Kind> = KindToHKT[Int];

  interface Template<Int extends Int.Kind>
  extends
  Int.Class {
    Int: <TName extends keyof (typeof _)>(this: HKT<Int>, name: TName) => Template<Int>[(typeof _)[TName]];
    [_.number]: T.Int;
    unwrap: (this: HKT<Int>) => T.Int;
    add: (this: HKT<Int>, other: HKT<Int>) => [new: HKT<Int>][0];
    mul: (this: HKT<Int>, other: HKT<Int>) => [new: HKT<Int>][0];
    sub: (this: HKT<Int>, other: HKT<Int>) => [new: HKT<Int>][0];
    negate: (this: HKT<Int>) => [new: HKT<Int>][0];
    abs: (this: HKT<Int>) => [new: HKT<Int>][0];
    signum: (this: HKT<Int>) => [sign: HKT<Int>][0];
  }
  namespace Base {
    interface Template<Int extends Int.Kind>
    extends
    T.Object.Pick<Int.Template<Int>, typeof _['Int'] | typeof _['number']> {
      newInt: (number: T.Int) => HKT<Int>;
    }
  }
  interface Base extends Base.Template<Int.Kind> {}

  type Constructor = C.Class<Int> & C.Class<{}, [number?: T.Int]>;
  interface Static {
    Base: C.Class<Int.Base, [number?: T.Int]>;
    add: (_: Int) => (_: Int) => Int;
    mul: (_: Int) => (_: Int) => Int;
    one: () => Int;
    zero: () => Int;
    sub: (_: Int) => (_: Int) => Int;
    negate: (_: Int) => Int;
    abs: (_: Int) => Int;
    signum: (_: Int) => Int;
    TypeClass: {
      Data: typeof TypeClass.Data;
      GHC: typeof TypeClass.GHC;
    };
  }
}
interface Int
extends
Int.Template<'Data.Int'>, Int.Base.Template<'Data.Int'> {
}
let IntMixin = new C.Mixin<
  C.Class<Int>,
  C.Class<Int.Base>
>(() => {
  let Int = new C.Class<Int>(
    function (this) {}
  );
  Int.prototype.Int = function (this, name) {
    return this[_[name]];
  };
  Int.prototype.unwrap = function (this) {
    return this[_.number];
  };
  Int.prototype.add = function (this, other) {
    return this.newInt(this.unwrap() + other.unwrap());
  };
  Int.prototype.mul = function (this, other) {
    return this.newInt(this.unwrap() * other.unwrap());
  };
  Int.prototype.sub = function (this, other) {
    return TypeClass.Data.Ring.sub(this)(other);
  };
  Int.prototype.negate = function (this) {
    return this.newInt(-this.unwrap());
  };
  Int.prototype.abs = function (this) {
    let int = this.unwrap();
    return this.newInt(int < 0 ? -int : int);
  };
  Int.prototype.signum = function (this) {
    let int = this.unwrap();
    return this.newInt(int < 0 ? -1 : 1);
  };
  return Int;
});
let Int = (function (): Int.Constructor & Int.Static {
  let Int: Int.Constructor = U.placeholder();
  let IntBase = (function () {
    let IntBase = new C.Class<Int.Base, [number?: T.Int]>(
      function (this, number = 0) {
        this[_.Int] = true;
        this[_.number] = number;
      }
    );
    IntBase.prototype.newInt = number => new IntAlias(number);
    return IntBase;
  })();
  Int = (
    C.mix(IntBase)
    .with(
      IntMixin
    )
    .Class()
  );
  let add: Int.Static['add'];
  add = a => b => a.add(b);
  let mul: Int.Static['mul'];
  mul = a => b => a.mul(b);
  let one: Int.Static['one'];
  one = () => new IntAlias(1);
  let zero: Int.Static['zero'];
  zero = () => new IntAlias(0);
  let sub: Int.Static['sub'];
  sub = a => b => a.sub(b);
  let negate: Int.Static['negate'];
  negate = a => a.negate();
  let abs: Int.Static['abs'];
  abs = a => a.abs();
  let signum: Int.Static['signum'];
  signum = a => a.signum();
  return P.Object.assign(Int, {
    Base: IntBase,
    add,
    mul,
    one,
    zero,
    sub,
    negate,
    abs,
    signum,
    TypeClass: {
      Data: TypeClass.Data,
      GHC: TypeClass.GHC,
    },
  });
})();
let IntAlias = Int;

export {Int, IntMixin, IntSymbols}

declare module 'lib/Haskell/Type/Data/Int/Int' {
  namespace Int {
    interface KindToHKT {
      ['Data.Int']: Int;
    }
  }
}