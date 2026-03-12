import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Int/TypeClass';
interface IntSymbols {
    readonly Int: unique symbol;
    readonly number: unique symbol;
}
declare const IntSymbols: IntSymbols;
declare let _: IntSymbols;
declare namespace Int {
    interface Class {
        [_.Int]: true;
    }
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<Int extends Int.Kind> = KindToHKT[Int];
    interface Template<Int extends Int.Kind> extends Int.Class {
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
        interface Template<Int extends Int.Kind> extends T.Object.Pick<Int.Template<Int>, typeof _['Int'] | typeof _['number']> {
            newInt: (number: T.Int) => HKT<Int>;
        }
    }
    interface Base extends Base.Template<Int.Kind> {
    }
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
interface Int extends Int.Template<'Data.Int'>, Int.Base.Template<'Data.Int'> {
}
declare let IntMixin: C.Mixin<C.Class<Int, any[]>, C.Class<Int.Base, any[]>>;
declare let Int: C.Class<Int, any[]> & C.Class<{}, [number?: number | undefined]> & Int.Static;
export { Int, IntMixin, IntSymbols };
declare module 'lib/Haskell/Type/Data/Int/Int' {
    namespace Int {
        interface KindToHKT {
            ['Data.Int']: Int;
        }
    }
}
