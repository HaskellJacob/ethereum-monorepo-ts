import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { String } from 'lib/Haskell/Type/Data/String';
import * as TypeClass from 'lib/Haskell/Type/Data/UnionString/TypeClass';
interface UnionStringSymbols {
    readonly UnionString: unique symbol;
}
declare const UnionStringSymbols: UnionStringSymbols;
declare let _: UnionStringSymbols;
declare namespace UnionString {
    interface Class extends String.Class {
        [_.UnionString]: true;
    }
    interface KindToHKT<TUnion extends T.String> extends String.KindToHKT {
    }
    type Kind = keyof KindToHKT<T.String>;
    type HKT<UnionString extends UnionString.Kind, TUnion extends T.String> = KindToHKT<TUnion>[UnionString];
    interface Template<UnionString extends UnionString.Kind, TUnion extends T.String> extends UnionString.Class, String.Template<UnionString> {
        UnionString: <TName extends keyof (typeof _)>(this: HKT<UnionString, TUnion>, name: TName) => Template<UnionString, TUnion>[(typeof _)[TName]];
        cata: (<TFunctions extends T.Object.Record<TUnion, T.Function<[]>>>(this: HKT<UnionString, TUnion>, fs: TFunctions) => {
            [K in TUnion]: T.Function.Ret<TFunctions[K]>;
        }[TUnion]);
    }
    namespace Base {
        interface Template<UnionString extends UnionString.Kind, TUnion extends T.String> extends T.Object.Pick<UnionString.Template<UnionString, TUnion>, typeof _['UnionString']>, String.Template<UnionString>, String.Base.Template<UnionString> {
            newUnionString: <TUnion extends T.String>(string: TUnion) => HKT<UnionString, TUnion>;
        }
    }
    interface Base<TUnion extends T.String> extends Base.Template<UnionString.Kind, TUnion> {
    }
    type Constructor = <TUnion extends T.String>() => C.Class<UnionString<TUnion>> & C.Class<{}, [string: TUnion]>;
    interface Static {
        TypeClass: typeof TypeClass;
    }
}
interface UnionString<TUnion extends T.String = T.String> extends UnionString.Template<'Data.UnionString', TUnion>, UnionString.Base.Template<'Data.UnionString', TUnion> {
}
declare let UnionStringMixin: <TUnion extends string>() => C.Mixin<C.Class<UnionString<TUnion>, any[]>, C.Class<UnionString.Base<TUnion>, any[]>>;
declare let UnionString: UnionString.Constructor & UnionString.Static;
export { UnionString, UnionStringMixin, UnionStringSymbols };
declare module 'lib/Haskell/Type/Data/String/String' {
    namespace String {
        interface KindToHKT {
            ['Data.UnionString']: UnionString;
        }
    }
}
declare module 'lib/Haskell/Type/Data/UnionString/UnionString' {
    namespace UnionString {
        interface KindToHKT<TUnion extends T.String> {
            ['Data.UnionString']: UnionString<TUnion>;
        }
    }
}
