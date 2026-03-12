import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Ordering/TypeClass';
interface OrderingSymbols {
    readonly Ordering: unique symbol;
    readonly LT: unique symbol;
    readonly EQ: unique symbol;
    readonly GT: unique symbol;
}
declare let OrderingSymbols: OrderingSymbols;
declare let _: OrderingSymbols;
declare namespace Ordering {
    interface Class {
        [_.Ordering]: true;
        [_.LT]: T.Bool;
        [_.EQ]: T.Bool;
        [_.GT]: T.Bool;
    }
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<Ordering extends Ordering.Kind> = KindToHKT[Ordering];
    interface Template<Ordering extends Ordering.Kind> extends Ordering.Class {
        Ordering: <TName extends keyof (typeof _)>(this: HKT<Ordering>, name: TName) => Template<Ordering>[(typeof _)[TName]];
        cata: <T0 = never, T1 = never, T2 = never, T3 = never>(this: HKT<Ordering>, fs: {
            LT?: (thisArg: HKT<Ordering>) => T0;
            EQ?: (thisArg: HKT<Ordering>) => T1;
            GT?: (thisArg: HKT<Ordering>) => T2;
            _?: (thisArg: HKT<Ordering>) => T3;
        }) => T0 | T1 | T2 | T3;
        invert: (this: HKT<Ordering>) => [new: HKT<Ordering>][0];
        compare: (this: HKT<Ordering>, other: HKT<Ordering>) => [ordering: HKT<Ordering>][0];
    }
    namespace Base {
        interface Template<Ordering extends Ordering.Kind> extends T.Object.Pick<Ordering.Template<Ordering>, typeof _['Ordering'] | typeof _['LT'] | typeof _['EQ'] | typeof _['GT']> {
            newLT: () => HKT<Ordering>;
            newEQ: () => HKT<Ordering>;
            newGT: () => HKT<Ordering>;
        }
    }
    interface Base extends Base.Template<Ordering.Kind> {
    }
    type Constructor = C.Class<Ordering> & C.Class<{}, [type: 'LT' | 'EQ' | 'GT']>;
    interface Static {
        Base: C.Class<Ordering.Base, [type: 'LT' | 'EQ' | 'GT']>;
        LT: () => Ordering;
        EQ: () => Ordering;
        GT: () => Ordering;
        TypeClass: typeof TypeClass;
    }
}
interface Ordering extends Ordering.Template<'Data.Ordering'>, Ordering.Base.Template<'Data.Ordering'> {
}
declare let OrderingMixin: C.Mixin<C.Class<Ordering, any[]>, C.Class<Ordering.Base, any[]>>;
declare let Ordering: C.Class<Ordering, any[]> & C.Class<{}, [type: "LT" | "EQ" | "GT"]> & Ordering.Static;
export { Ordering, OrderingMixin, OrderingSymbols };
declare module 'lib/Haskell/Type/Data/Ordering/Ordering' {
    namespace Ordering {
        interface KindToHKT {
            ['Data.Ordering']: Ordering;
        }
    }
}
