import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/String/TypeClass';
interface StringSymbols {
    readonly String: unique symbol;
    readonly string: unique symbol;
}
declare const StringSymbols: StringSymbols;
declare let _: StringSymbols;
declare namespace String {
    interface Class {
        [_.String]: true;
    }
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<String extends String.Kind> = KindToHKT[String];
    interface Template<String extends String.Kind> extends String.Class {
        String: <TName extends keyof (typeof _)>(this: HKT<String>, name: TName) => Template<String>[(typeof _)[TName]];
        [_.string]: T.String;
        toString: (this: HKT<String>) => T.String;
        concat: (this: HKT<String>, other: HKT<String>) => [new: HKT<String>][0];
    }
    namespace Base {
        interface Template<String extends String.Kind> extends T.Object.Pick<String.Template<String>, typeof _['string']> {
            newString: (string: T.String) => HKT<String>;
        }
    }
    interface Base extends Base.Template<String.Kind> {
    }
    type Constructor = C.Class<String> & C.Class<{}, [string?: T.String]>;
    interface Static {
        Base: C.Class<String.Base, [string?: T.String]>;
        TypeClass: typeof TypeClass;
    }
}
interface String extends String.Template<'Data.String'>, String.Base.Template<'Data.String'> {
}
declare let StringMixin: C.Mixin<C.Class<String, any[]>, C.Class<String.Base, any[]>>;
declare let String: C.Class<String, any[]> & C.Class<{}, [string?: string | undefined]> & String.Static;
export { String, StringMixin, StringSymbols };
declare module 'lib/Haskell/Type/Data/String/String' {
    namespace String {
        interface KindToHKT {
            ['Data.String']: String;
        }
    }
}
