import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Function/Function2/TypeClass';
interface Function2Symbols {
    readonly Function2: unique symbol;
    readonly fn: unique symbol;
}
declare const Function2Symbols: Function2Symbols;
declare let _: Function2Symbols;
declare namespace Function2 {
    interface Class {
        [_.Function2]: true;
    }
    interface KindToHKT<T0, T1> {
    }
    type Kind = keyof KindToHKT<T.Any, T.Any>;
    type HKT<Function2 extends Function2.Kind, T0, T1> = KindToHKT<T0, T1>[Function2];
    interface Template<Function2 extends Function2.Kind, T0, T1> extends Function2.Class {
        Function2: <TName extends keyof (typeof _)>(this: HKT<Function2, T0, T1>, name: TName) => Template<Function2, T0, T1>[(typeof _)[TName]];
        [_.fn]: (_: T0) => T1;
        unwrap: (this: HKT<Function2, T0, T1>) => (_: T0) => T1;
        apply: (this: HKT<Function2, T0, T1>, arg: T0) => T1;
        compose: <T2>(this: HKT<Function2, T0, T1>, rhs: HKT<Function2, T2, T0>) => [new: HKT<Function2, T2, T1>][0];
        ['(.)']: this['compose'];
    }
    namespace Base {
        interface Template<Function2 extends Function2.Kind, T0, T1> extends T.Object.Pick<Function2.Template<Function2, T0, T1>, typeof _['Function2'] | typeof _['fn']> {
            newFunction2: <T0, T1>(fn: (_: T0) => T1) => HKT<Function2, T0, T1>;
        }
    }
    interface Base<T0, T1> extends Base.Template<Function2.Kind, T0, T1> {
    }
    type Constructor = <T0 = T.Any, T1 = T.Any>() => C.Class<Function2<T0, T1>> & C.Class<{}, [fn: (_: T0) => T1]>;
    interface Static {
        Base: <T0, T1>() => C.Class<Function2.Base<T0, T1>, [fn: (_: T0) => T1]>;
        compose: <T1, T2>(_: Function2<T1, T2>) => <T0>(_: Function2<T0, T1>) => Function2<T0, T2>;
        TypeClass: typeof TypeClass;
    }
}
interface Function2<T0, T1> extends Function2.Template<'Data.Function2', T0, T1>, Function2.Base.Template<'Data.Function2', T0, T1> {
}
declare let Function2Mixin: <T0 = any, T1 = any>() => C.Mixin<C.Class<Function2<T0, T1>, any[]>, C.Class<Function2.Base<T0, T1>, any[]>>;
declare let Function2: Function2.Constructor & Function2.Static;
export { Function2, Function2Mixin, Function2Symbols };
declare module 'lib/Haskell/Type/Data/Function/Function2/Function2' {
    namespace Function2 {
        interface KindToHKT<T0, T1> {
            ['Data.Function2']: Function2<T0, T1>;
        }
    }
}
