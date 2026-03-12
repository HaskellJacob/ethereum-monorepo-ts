import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {UnionString} from 'lib/Haskell/Type/Data/UnionString'
import {Cata} from 'lib/Haskell/Type/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Ordering/TypeClass'

interface OrderingSymbols {
  readonly Ordering: unique symbol;
  readonly LT: unique symbol;
  readonly EQ: unique symbol;
  readonly GT: unique symbol;
}
let OrderingSymbols = {
  Ordering: Symbol('Ordering'),
  LT: Symbol('Ordering.LT'),
  EQ: Symbol('Ordering.EQ'),
  GT: Symbol('Ordering.GT'),
} as OrderingSymbols;
let _ = OrderingSymbols;

declare namespace Ordering {
  interface Class {
    [_.Ordering]: true;
    [_.LT]: T.Bool;
    [_.EQ]: T.Bool;
    [_.GT]: T.Bool;
  }
  
  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<Ordering extends Ordering.Kind> = KindToHKT[Ordering];

  interface Template<Ordering extends Ordering.Kind>
  extends
  Ordering.Class {
    Ordering: <TName extends keyof (typeof _)>(this: HKT<Ordering>, name: TName) => Template<Ordering>[(typeof _)[TName]];
    cata: <T0 = never, T1 = never, T2 = never, T3 = never>(this: HKT<Ordering>, fs: Cata<{
      LT: (thisArg: HKT<Ordering>) => T0;
      EQ: (thisArg: HKT<Ordering>) => T1;
      GT: (thisArg: HKT<Ordering>) => T2;
      _: (thisArg: HKT<Ordering>) => T3;
    }>) => T0 | T1 | T2 | T3;
    invert: (this: HKT<Ordering>) => [new: HKT<Ordering>][0];
    compare: (this: HKT<Ordering>, other: HKT<Ordering>) => [ordering: HKT<Ordering>][0];
  }
  
  namespace Base {
    interface Template<Ordering extends Ordering.Kind>
    extends
    T.Object.Pick<Ordering.Template<Ordering>, typeof _['Ordering'] | typeof _['LT'] | typeof _['EQ'] | typeof _['GT']> {
      newLT: () => HKT<Ordering>;
      newEQ: () => HKT<Ordering>;
      newGT: () => HKT<Ordering>;
    }
  }
  interface Base extends Base.Template<Ordering.Kind> {}

  type Constructor = C.Class<Ordering> & C.Class<{}, [type: 'LT' | 'EQ' | 'GT']>;
  interface Static {
    Base: C.Class<Ordering.Base, [type: 'LT' | 'EQ' | 'GT']>;
    LT: () => Ordering;
    EQ: () => Ordering;
    GT: () => Ordering;
    TypeClass: typeof TypeClass;
  }
}
interface Ordering
extends
Ordering.Template<'Data.Ordering'>, Ordering.Base.Template<'Data.Ordering'> {
}

let OrderingMixin = new C.Mixin<
  C.Class<Ordering>,
  C.Class<Ordering.Base>
>(() => {
  let Ordering = new C.Class<Ordering>(
    function (this) {}
  );
  Ordering.prototype.Ordering = function (this, name) {
    return this[_[name]];
  };
  Ordering.prototype.cata = function (this, fs) {
    type TFunctions = typeof fs;
    type TFunction = TFunctions[keyof TFunctions];
    let f: TFunction = undefined;
    if (this.Ordering('LT'))
      f = fs['LT'] || fs['_'];
    if (this.Ordering('EQ'))
      f = fs['EQ'] || fs['_'];
    if (this.Ordering('GT'))
      f = fs['GT'] || fs['_'];
    if (f)
      return f(this);
    throw new Error();
  };
  Ordering.prototype.invert = function (this) {
    return (
      this.cata({
        LT: () => this.newGT(),
        EQ: () => this.newEQ(),
        GT: () => this.newLT(),
      })
    );
  };
  Ordering.prototype.compare = function (this, other) {
    return (
      this.cata({
        LT: () => (
          other.cata({
            LT: () => this.newEQ(),
            EQ: () => this.newLT(),
            GT: () => this.newLT(),
          })
        ),
        EQ: () => (
          other.cata({
            LT: () => this.newGT(),
            EQ: () => this.newEQ(),
            GT: () => this.newLT(),
          })
        ),
        GT: () => (
          other.cata({
            LT: () => this.newGT(),
            EQ: () => this.newGT(),
            GT: () => this.newEQ(),
          })
        ),
      })
    );
  };
  return Ordering;
});

let Ordering = (function (): Ordering.Constructor & Ordering.Static {
  let Ordering: Ordering.Constructor = U.placeholder();
  let OrderingBase = (function () {
    let OrderingBase = new C.Class<Ordering.Base, [type: 'LT' | 'EQ' | 'GT']>(
      function (this, type) {
        this[_.Ordering] = true;
        new (UnionString<typeof type>())(type).cata({
          LT: () => {
            this[_.LT] = true;
            this[_.EQ] = false;
            this[_.GT] = false;
          },
          EQ: () => {
            this[_.LT] = false;
            this[_.EQ] = true;
            this[_.GT] = false;
          },
          GT: () => {
            this[_.LT] = false;
            this[_.EQ] = false;
            this[_.GT] = true;
          },
        });
      }
    );
    OrderingBase.prototype.newLT = () => LT();
    OrderingBase.prototype.newEQ = () => EQ();
    OrderingBase.prototype.newGT = () => GT();
    return OrderingBase;
  })();
  Ordering = (
    C.mix(OrderingBase)
    .with(OrderingMixin)
    .Class()
  );
  let LT: Ordering.Static['LT'];
  LT = () => new OrderingAlias('LT');
  let EQ: Ordering.Static['EQ'];
  EQ = () => new OrderingAlias('EQ');
  let GT: Ordering.Static['GT'];
  GT = () => new OrderingAlias('GT');
  return P.Object.assign(Ordering, {
    Base: OrderingBase,
    LT,
    EQ,
    GT,
    TypeClass,
  });
})();
let OrderingAlias = Ordering;

export {Ordering, OrderingMixin, OrderingSymbols}

declare module 'lib/Haskell/Type/Data/Ordering/Ordering' {
  namespace Ordering {
    interface KindToHKT {
      ['Data.Ordering']: Ordering;
    }
  }
}