import * as T from 'lib/Type';
import * as C from 'lib/Common';
interface StringStructureSymbols {
    readonly StringStructure: unique symbol;
    readonly characters: unique symbol;
    readonly normalizeIndex: unique symbol;
}
declare const StringStructureSymbols: StringStructureSymbols;
declare let _: StringStructureSymbols;
declare namespace StringStructure {
    interface Class {
        [_.StringStructure]: true;
    }
    interface Template<TStringStructure extends StringStructure.Class = StringStructure.Class> extends StringStructure.Class {
        StringStructure: <TName extends keyof (typeof _)>(this: TStringStructure, name: TName) => Template<TStringStructure>[(typeof _)[TName]];
        [_.characters]: T.String[];
        [_.normalizeIndex]: (this: TStringStructure, index: T.Int) => [normalizedIndex: T.Int][0];
        slice: (this: TStringStructure, indexBegin?: T.Int, indexEnd?: T.Int) => [newStringStructure: TStringStructure][0];
        substring: (this: TStringStructure, indexBegin?: T.Int, length?: T.Int) => [newStringStructure: TStringStructure][0];
        append: (this: TStringStructure, character: T.String) => TStringStructure;
        concat: (this: TStringStructure, other: TStringStructure) => [newStringStructure: TStringStructure][0];
        indexOf: (this: TStringStructure, subStringStructure: TStringStructure, indexBegin?: T.Int) => [index: -1 | T.Int][0];
        toString: (this: TStringStructure) => T.String;
    }
    type Constructor = C.Class<StringStructure> & C.Class<{}, [string?: T.String]>;
    interface Static {
    }
    namespace Base {
        interface Template<TStringStructure extends StringStructure.Class = StringStructure.Class> extends T.Object.Pick<StringStructure.Template<TStringStructure>, typeof _['characters']> {
            newStringStructure: (string?: T.String) => StringStructure;
        }
    }
    interface Base extends Base.Template {
    }
}
interface StringStructure extends StringStructure.Template<StringStructure>, StringStructure.Base.Template<StringStructure> {
}
declare let StringStructureMixin: C.Mixin<C.Class<StringStructure, any[]>, C.Class<StringStructure.Base, any[]>>;
declare let StringStructure: C.Class<StringStructure, any[]> & C.Class<{}, [string?: string | undefined]> & StringStructure.Static;
export { StringStructure, StringStructureMixin, StringStructureSymbols };
