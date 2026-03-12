import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Function2, Function2Symbols } from 'lib/Haskell/Type/Data/Function/Function2';
interface Function1Symbols {
    readonly Function1: unique symbol;
}
declare const Function1Symbols: Function1Symbols;
declare let _: Function1Symbols;
declare let _0: Function2Symbols;
declare namespace Function1 {
    interface Class {
        [_.Function1]: true;
    }
    interface KindToHKT<T0> extends Function2.KindToHKT<T0, T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Function1 extends Function1.Kind, T0> = KindToHKT<T0>[Function1];
    interface Template<Function1 extends Function1.Kind, T0> extends Function1.Class, Function2.Template<Function1, T0, T0> {
        Function1: <TName extends keyof (typeof _)>(this: HKT<Function1, T0>, name: TName) => Template<Function1, T0>[(typeof _)[TName]];
    }
    namespace Base {
        interface Template<Function1 extends Function1.Kind, T0> extends T.Object.Pick<Function1.Template<Function1, T0>, typeof _['Function1'] | typeof _0['fn']>, Function2.Template<Function1, T0, T0>, Function2.Base.Template<Function1, T0, T0> {
            newFunction1: <T0>(fn: (_: T0) => T0) => HKT<Function1, T0>;
        }
    }
    interface Base<T0> extends Base.Template<Function1.Kind, T0> {
    }
    type Constructor = <T0 = T.Any>() => C.Class<Function1<T0>> & C.Class<{}, [fn: (_: T0) => T0]>;
    interface Static {
        id: <T0>() => Function1<T0>;
    }
}
interface Function1<T0> extends Function1.Template<'Data.Function1', T0>, Function1.Base.Template<'Data.Function1', T0> {
}
declare let Function1Mixin: <T0 = any>() => C.Mixin<C.Class<Function1<T0>, any[]>, C.Class<Function1.Base<T0>, any[]>>;
declare let Function1: Function1.Constructor & Function1.Static;
export { Function1, Function1Mixin, Function1Symbols };
declare module 'lib/Haskell/Type/Data/Function/Function1/Function1' {
    namespace Function1 {
        interface KindToHKT<T0> {
            ['Data.Function1']: Function1<T0>;
        }
    }
}
declare module 'lib/Haskell/Type/Data/Function/Function2/Function2' {
    namespace Function2 {
        interface KindToHKT<T0, T1> {
            ['Data.Function1']: Function1<T0>;
        }
    }
}
