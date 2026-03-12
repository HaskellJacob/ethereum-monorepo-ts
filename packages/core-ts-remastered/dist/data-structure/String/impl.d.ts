import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface StringInternalKeys {
    readonly String: unique symbol;
    readonly str: unique symbol;
    readonly length: unique symbol;
    readonly normalizeIndex: unique symbol;
}
declare const StringInternalKeys: StringInternalKeys;
declare let _: StringInternalKeys;
declare namespace String {
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<String extends String.Kind> = KindToHKT[String];
    interface Template<String extends String.Kind> extends String.Template.Super<String>, String.Template.Mixin<String> {
    }
    namespace Template {
        interface Mixin<String extends String.Kind> {
            [_.String]: true;
            [_.str]: T.String;
            [_.length]: () => T.Int;
            [_.normalizeIndex]: (index: T.Int) => [normalizedIndex: T.Int][0];
            String: CallMethod<(<TKey extends keyof Mixin<String>>(key: TKey) => Mixin<String>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<String>[(typeof _)[TInternalKey]]>;
            constructor: $.Class<HKT<String>, T.Any[]>;
            middleware: (thisArg: HKT<String>) => HKT<String>;
            newString: (str: T.String) => HKT<String>;
            /** overridden */
            new: (str: T.String) => HKT<String>;
            clone: () => HKT<String>;
            concat: (rear: HKT<String>) => HKT<String>;
            slice: (indexBegin?: T.Int, indexEnd?: T.Int) => HKT<String>;
            substring: (indexBegin?: T.Int, length?: T.Int) => HKT<String>;
            reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, char: HKT<String>, index: T.Int, thisArg: HKT<String>) => TAcc) => TAcc;
            reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, char: HKT<String>, index: T.Int, thisArg: HKT<String>) => TAcc) => TAcc;
            map: (f: (char: HKT<String>, index: T.Int, thisArg: HKT<String>) => HKT<String>) => HKT<String>;
            replace: (indexBegin?: T.Int, indexEnd?: T.Int) => (replacer: HKT<String>) => HKT<String>;
            replace_: (indexBegin?: T.Int, indexEnd?: T.Int) => (f: (char: HKT<String>, index: T.Int, thisArg: HKT<String>) => HKT<String>) => HKT<String>;
            replaceAt: (index: T.Int) => (replacer: HKT<String>) => HKT<String>;
            transplant: (newThisArg: HKT<String>) => [thisArg: HKT<String>][0];
            toLowerCase: () => HKT<String>;
            toUpperCase: () => HKT<String>;
            equal: (other: HKT<String>) => T.Bool;
            indexOf: (subString: HKT<String>, indexBegin?: T.Int) => T.Int | -1;
            lastIndexOf: (subString: HKT<String>, indexBegin?: T.Int) => T.Int | -1;
            indexOf_: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => T.Int | -1;
            lastIndexOf_: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => T.Int | -1;
            find: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => HKT<String> | null;
            findLast: (length: T.Int, predicate: (subString: HKT<String>) => T.Bool, indexBegin?: T.Int) => HKT<String> | null;
            ignoreCharacter: (predicate: (char: HKT<String>) => T.Bool) => HKT<String>;
        }
        interface Super<String extends String.Kind> {
            ctorArgs: () => [str: T.String];
        }
    }
    interface Constructor {
        (): $.Class<String, [str: T.String]>;
    }
    interface Class extends Constructor {
        Super: <String extends String.Kind>() => $.Class<String.Template.Super<String>, [str: T.String]>;
        toLowerCase: () => $.Class.Transformer<$.Class<HKT<String.Kind>>>;
        ignoreCharacter: (predicate: (char: T.String) => T.Bool) => $.Class.Transformer<$.Class<HKT<String.Kind>>>;
    }
}
declare let StringMixin: <String extends keyof String.KindToHKT>() => $.Mixin<String.Template.Mixin<String>, String.Template.Super<String>>;
declare let String: String.Class;
interface String extends String.Template<'String'> {
}
export { String, StringMixin, StringInternalKeys, };
export default String;
declare module 'lib/data-structure/String/impl' {
    namespace String {
        interface KindToHKT {
            'String': String;
        }
    }
}
