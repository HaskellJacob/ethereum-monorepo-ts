import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as TypeClass from 'lib/Haskell/Type/Data/Tuple/TypeClass'

interface TupleSymbols {
  readonly Tuple: unique symbol;
  readonly value0: unique symbol;
  readonly value1: unique symbol;
}
const TupleSymbols = {
  Tuple: Symbol('Tuple T0 T1'),
  value0: Symbol('Tuple.prototype.value0'),
  value1: Symbol('Tuple.prototype.value1'),
} as TupleSymbols;
let _ = TupleSymbols;

declare namespace Tuple {
  interface Class {
    [_.Tuple]: true;
  }
  
  interface KindToHKT<T0, T1> {}
  type Kind = keyof KindToHKT<T.Any, T.Any>;
  type HKT<Tuple extends Tuple.Kind, T0, T1> = KindToHKT<T0, T1>[Tuple];

  interface Template<Tuple extends Tuple.Kind, T0, T1>
  extends 
  Tuple.Class {
    Tuple: <TName extends keyof (typeof _)>(this: HKT<Tuple, T0, T1>, name: TName) => Template<Tuple, T0, T1>[(typeof _)[TName]];
    [_.value0]: T0;
    [_.value1]: T1;
    fst: (this: HKT<Tuple, T0, T1>) => T0;
    snd: (this: HKT<Tuple, T0, T1>) => T1;
    swap: (this: HKT<Tuple, T0, T1>) =>  HKT<Tuple, T1, T0>;
    bimap: <T2, T3>(this: HKT<Tuple, T0, T1>, lmap: (fst: T0) => T2, rmap: (snd: T1) => T3) => [new: HKT<Tuple, T2, T3>][0];
  }
  namespace Base {
    interface Template<Tuple extends Tuple.Kind, T0, T1>
    extends 
    T.Object.Pick<Tuple.Template<Tuple, T0, T1>, typeof _['Tuple'] | typeof _['value0'] | typeof _['value1']> {
      newTuple: <T0, T1>(fst: T0, snd: T1) => HKT<Tuple, T0, T1>;
    }
  }
  interface Base<T0, T1> extends Base.Template<Tuple.Kind, T0, T1> {}
  
  type Constructor = <T0, T1>() => C.Class<Tuple<T0, T1>> & C.Class<{}, [fst: T0, snd: T1]>;
  interface Static {
    fst: <T0, T1>(_: Tuple<T0, T1>) => T0;
    snd: <T0, T1>(_: Tuple<T0, T1>) => T1;
    curry: <T0, T1, T2>(_: (_: Tuple<T0, T1>) => T2) => (_: T0) => (_: T1) => T2;
    uncurry: <T0, T1, T2>(_: (_: T0) => (_: T1) => T2) => (_: Tuple<T0, T1>) => T2;
    swap: <T0, T1>(_: Tuple<T0, T1>) => Tuple<T1, T0>;
    TypeClass: typeof TypeClass;
  }
}
interface Tuple<T0, T1> 
extends 
Tuple.Template<'Data.Tuple', T0, T1>, Tuple.Base.Template<'Data.Tuple', T0, T1> {
}

let TupleMixin = <T0, T1>() => new C.Mixin<
  C.Class<Tuple<T0, T1>>,
  C.Class<Tuple.Base<T0, T1>>
>(() => {
  let Tuple = new C.Class<Tuple<T0, T1>>(
    function (this) {}
  );
  Tuple.prototype.Tuple = function (this, name) {
    return this[_[name]];
  };
  Tuple.prototype.fst = function (this) {
    return this[_.value0];
  };
  Tuple.prototype.snd = function (this) {
    return this[_.value1];
  };
  Tuple.prototype.swap = function (this) {
    return this.newTuple(this[_.value1], this[_.value0]);
  };
  Tuple.prototype.bimap = function (this, lmap, rmap) {
    return this.newTuple(lmap(this[_.value0]), rmap(this[_.value1]));
  };
  return Tuple;
});
let Tuple = (function (): Tuple.Constructor & Tuple.Static {
  let Tuple: Tuple.Constructor;
  let TupleBase = <T0, T1>() => (function () {
    let TupleBase = new C.Class<Tuple.Base<T0, T1>, [fst: T0, snd: T1]>(
      function (this, fst, snd) {
        this[_.Tuple] = true;
        this[_.value0] = fst;
        this[_.value1] = snd;
      }
    );
    TupleBase.prototype.newTuple = (fst, snd) => new (TupleAlias<typeof fst, typeof snd>())(fst, snd);
    return TupleBase;
  })();
  Tuple = <T0, T1>() => (function () {
    let Tuple = (
      C.mix(TupleBase<T0, T1>())
      .with(TupleMixin<T0, T1>())
      .Class()
    );
    return Tuple;
  })();
  let fst: Tuple.Static['fst'];
  fst = tuple => tuple.fst();
  let snd: Tuple.Static['snd'];
  snd = tuple => tuple.snd();
  let curry: Tuple.Static['curry'];
  curry = f => t0 => t1 => (
    f(new (TupleAlias<typeof t0, typeof t1>())(t0, t1))
  );
  let uncurry: Tuple.Static['uncurry'];
  uncurry = f => tuple => (
    f(fst(tuple))(snd(tuple))
  );
  let swap: Tuple.Static['swap'];
  swap = tuple => tuple.swap();
  return P.Object.assign(Tuple, {
    fst,
    snd,
    curry,
    uncurry,
    swap,
    TypeClass,
  });
})();
let TupleAlias = Tuple;

export {Tuple, TupleMixin, TupleSymbols}

declare module 'lib/Haskell/Type/Data/Tuple/Tuple' {
  namespace Tuple {
    interface KindToHKT<T0, T1> {
      ['Data.Tuple']: Tuple<T0, T1>;
    }
  }
}