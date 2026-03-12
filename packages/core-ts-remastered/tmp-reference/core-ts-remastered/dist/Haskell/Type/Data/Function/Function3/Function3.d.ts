import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Function2, Function2Symbols } from 'lib/Haskell/Type/Data/Function/Function2';
interface Function3Symbols {
    readonly Function3: unique symbol;
}
declare const Function3Symbols: Function3Symbols;
declare let _: Function3Symbols;
declare let _0: Function2Symbols;
declare namespace Function3 {
    interface Class {
        [_.Function3]: true;
    }
    interface KindToHKT<T0, T1, T2> extends Function2.KindToHKT<T0, (_: T1) => T2> {
    }
    type Kind = keyof KindToHKT<T.Any, T.Any, T.Any>;
    type HKT<Function3 extends Function3.Kind, T0, T1, T2> = KindToHKT<T0, T1, T2>[Function3];
    interface Template<Function3 extends Function3.Kind, T0, T1, T2> extends Function3.Class, Function2.Template<Function3, T0, (_: T1) => T2> {
        Function3: <TName extends keyof (typeof _)>(this: HKT<Function3, T0, T1, T2>, name: TName) => Template<Function3, T0, T1, T2>[(typeof _)[TName]];
        reduce: (this: HKT<Function3, T0, T1, T2>, arg: T0) => Function2<T1, T2>;
        flip: (this: HKT<Function3, T0, T1, T2>) => [new: HKT<Function3, T1, T0, T2>][0];
    }
    namespace Base {
        interface Template<Function3 extends Function3.Kind, T0, T1, T2> extends T.Object.Pick<Function3.Template<Function3, T0, T1, T2>, typeof _['Function3'] | typeof _0['fn']>, Function2.Template<Function3, T0, (_: T1) => T2>, Function2.Base.Template<Function3, T0, (_: T1) => T2> {
            newFunction3: <T0, T1, T2>(fn: (_: T0) => (_: T1) => T2) => HKT<Function3, T0, T1, T2>;
        }
    }
    interface Base<T0, T1, T2> extends Base.Template<Function3.Kind, T0, T1, T2> {
    }
    type Constructor = <T0 = T.Any, T1 = T.Any, T2 = T.Any>() => C.Class<Function3<T0, T1, T2>> & C.Class<{}, [fn: (_: T0) => (_: T1) => T2]>;
    interface Static {
        const: <T0, T1>() => Function3<T0, T1, T0>;
        flip: <T0, T1, T2>(_: Function3<T0, T1, T2>) => Function3<T1, T0, T2>;
    }
}
interface Function3<T0, T1, T2> extends Function3.Template<'Data.Function3', T0, T1, T2>, Function3.Base.Template<'Data.Function3', T0, T1, T2> {
}
declare let Function3Mixin: <T0 = any, T1 = any, T2 = any>() => C.Mixin<C.Class<Function3<T0, T1, T2>, any[]>, C.Class<Function3.Base<T0, T1, T2>, any[]>>;
declare let Function3: Function3.Constructor & Function3.Static;
export { Function3, Function3Mixin, Function3Symbols };
declare module 'lib/Haskell/Type/Data/Function/Function3/Function3' {
    namespace Function3 {
        interface KindToHKT<T0, T1, T2> {
            ['Data.Function3']: Function3<T0, T1, T2>;
        }
    }
}
declare module 'lib/Haskell/Type/Data/Function/Function2/Function2' {
    namespace Function2 {
        interface KindToHKT<T0, T1> {
            ['Data.Function3']: Function3<T0, T.Function.Args<T1>[0], T.Function.Ret<T1>>;
        }
    }
}
