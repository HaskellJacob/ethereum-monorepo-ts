import * as T from 'lib/type';
import * as $ from 'lib/$';
import { String } from 'lib/data-structure/String/impl';
declare namespace StringProxy {
    interface Template<String extends String.Kind> extends StringProxy.Template.Super<String>, StringProxy.Template.Mixin<String> {
    }
    namespace Template {
        interface Mixin<String extends String.Kind> {
            length: T.Int;
            [index: T.Int]: HKT<String>;
        }
        interface Super<String extends String.Kind> extends String.Template<String> {
        }
    }
    interface Constructor {
        (): $.Class<StringProxy, [str: T.String]>;
    }
    interface Class extends Constructor {
        toLowerCase: String.Class['toLowerCase'];
        ignoreCharacter: String.Class['ignoreCharacter'];
    }
    type HKT<String extends String.Kind> = String.HKT<String>;
    type Kind = String.Kind;
}
declare let StringProxyMixin: <String extends keyof String.KindToHKT>() => $.Mixin<StringProxy.Template.Mixin<String>, StringProxy.Template.Super<String>>;
declare let StringProxy: StringProxy.Class;
interface StringProxy extends StringProxy.Template<'StringProxy'> {
}
export { StringProxy, StringProxyMixin, };
export default StringProxy;
declare module 'lib/data-structure/String/impl' {
    namespace String {
        interface KindToHKT {
            'StringProxy': StringProxy;
        }
    }
}
