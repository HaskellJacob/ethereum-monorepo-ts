import * as $ from 'lib/$';
import * as T from 'lib/type';
import { StringProxy as StringES5 } from 'lib/data-structure/String/Proxy/impl';
import HKT = StringES5.HKT;
import Kind = StringES5.Kind;
interface InternalKeys {
    readonly ES5: unique symbol;
}
declare const InternalKeys: InternalKeys;
declare let _: InternalKeys;
type _ = typeof _;
interface String extends StringES5 {
}
declare namespace String {
    interface BaseConstructor<String extends Kind = Kind> {
        String: true;
        new (...args: T.Any[]): T.Any;
        ES5: () => $.Class<HKT<String>>;
        setES5: (ES5: $.Class<HKT<String>>) => void;
        clone: () => BaseConstructor<String>;
    }
    interface Constructor extends BaseConstructor<'String'> {
        new (str: T.String): String;
        prototype: Omit<String, 'constructor'> & {
            constructor: Constructor;
        };
        [_.ES5]: $.Class<StringES5, [str: T.String]>;
        ES5: () => $.Class<StringES5, [str: T.String]>;
        setES5: (ES5: $.Class<StringES5, [str: T.String]>) => void;
        clone: () => Constructor;
        toLowerCase: <TConstructor extends String.BaseConstructor>(_: TConstructor) => TConstructor;
        ignoreCharacter: (predicate: (char: T.String) => T.Bool) => <TConstructor extends String.BaseConstructor>(_: TConstructor) => TConstructor;
    }
    type Constructor_ = Constructor & {
        Base: BaseConstructor<'String'>;
    };
}
declare let String: String.Constructor_;
export { String };
export default String;
