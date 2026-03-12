import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Cata } from 'lib/Haskell/Type/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Maybe/TypeClass';
interface MaybeSymbols {
    readonly Maybe: unique symbol;
    readonly Just: unique symbol;
    readonly Nothing: unique symbol;
    readonly value: unique symbol;
}
declare const MaybeSymbols: MaybeSymbols;
declare let _: MaybeSymbols;
declare namespace Maybe {
    interface Class {
        [_.Maybe]: true;
        [_.Just]: T.Bool;
        [_.Nothing]: T.Bool;
    }
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Maybe extends Maybe.Kind, T0> = KindToHKT<T0>[Maybe];
    interface Template<Maybe extends Maybe.Kind, T0> extends Maybe.Class {
        Maybe: <TName extends keyof (typeof _)>(this: HKT<Maybe, T0>, name: TName) => Template<Maybe, T0>[(typeof _)[TName]];
        [_.value]: T0;
        cata: <T1 = never, T2 = never, T3 = never>(this: HKT<Maybe, T0>, fs: Cata<{
            Just: (value: T0, thisArg: HKT<Maybe, T0>) => T1;
            Nothing: (thisArg: HKT<Maybe, T0>) => T2;
            _: (thisArg: HKT<Maybe, T0>) => T3;
        }>) => T1 | T2 | T3;
        map: <T1>(this: HKT<Maybe, T0>, f: (value: T0) => T1) => HKT<Maybe, T1>;
    }
    namespace Base {
        interface Template<Maybe extends Maybe.Kind, T0> extends T.Object.Pick<Maybe.Template<Maybe, T0>, typeof _['value'] | typeof _['Just'] | typeof _['Nothing']> {
            newJust: <T1>(value: T1) => HKT<Maybe, T1>;
            newNothing: <T1 = never>() => HKT<Maybe, T1>;
        }
    }
    interface Base<T0> extends Base.Template<Maybe.Kind, T0> {
    }
    type Constructor = <T0>() => C.Class<Maybe<T0>> & C.Class<{}, [type: 'Just' | 'Nothing', value: T0]>;
    interface Static {
        Just: <T0>(value: T0) => HKT<Maybe.Kind, T0>;
        Nothing: <T0 = never>() => HKT<Maybe.Kind, T0>;
        TypeClass: typeof TypeClass;
    }
}
interface Maybe<T0> extends Maybe.Template<'Data.Maybe', T0>, Maybe.Base.Template<'Data.Maybe', T0> {
}
declare let MaybeMixin: <T0>() => C.Mixin<C.Class<Maybe<T0>, any[]>, C.Class<Maybe.Base<T0>, any[]>>;
declare let Maybe: Maybe.Constructor & Maybe.Static;
export { Maybe, MaybeMixin, MaybeSymbols };
declare module 'lib/Haskell/Type/Data/Maybe/Maybe' {
    namespace Maybe {
        interface KindToHKT<T0> {
            ['Data.Maybe']: Maybe<T0>;
        }
    }
}
