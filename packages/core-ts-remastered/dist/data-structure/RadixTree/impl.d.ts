import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { CallMethod } from 'lib/data-structure/common';
interface RadixTreeInternalKeys {
    readonly RadixTree: unique symbol;
    readonly keyPrefix: unique symbol;
    readonly parent: unique symbol;
    readonly children: unique symbol;
}
declare const RadixTreeInternalKeys: RadixTreeInternalKeys;
declare let _: RadixTreeInternalKeys;
declare namespace RadixTree {
    interface Template<RadixTree extends NAryTree.Kind> extends RadixTree.Template.Super<RadixTree>, RadixTree.Template.Mixin<RadixTree> {
    }
    namespace Template {
        interface Mixin<RadixTree extends NAryTree.Kind> {
            [_.RadixTree]: true;
            [_.keyPrefix]: T.String;
            [_.parent]: HKT<RadixTree> | null;
            [_.children]: HKT<RadixTree>[];
            RadixTree: (CallMethod<(<TKey extends keyof Mixin<RadixTree>>(key: TKey) => Mixin<RadixTree>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<RadixTree>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<RadixTree>;
            });
            newNAryTree: (key: T.String) => NAryTree.HKT<RadixTree, T.String>;
            ctorArgs: () => [key: T.String];
            shouldOmitBlankPrefix: () => T.Bool;
            insert: (key: T.String) => [treeInserted: HKT<RadixTree>][0];
            getRoot: () => HKT<RadixTree>;
            find_: (keyPrefix: T.String) => [subtree: HKT<RadixTree> | null][0];
            _find: (keyPrefix: T.String) => [subtree: HKT<RadixTree> | null][0];
            find: (key: T.String) => [leaf: HKT<RadixTree> | null][0];
            findPrefixMatches: (keyPrefix: T.String, limit?: T.Int) => [prefixMatches: T.String[]][0];
            computeKey: () => [key: T.String][0];
            remove: (key: T.String) => [treeRemoved: HKT<RadixTree> | null][0];
        }
        interface Super<RadixTree extends NAryTree.Kind> extends NAryTree.Template<RadixTree, T.String> {
            parent: () => HKT<RadixTree> | null;
        }
        interface MixinPlus<RadixTree extends NAryTree.Kind> extends NAryTree.Template.Mixin<RadixTree, T.String>, RadixTree.Template.Mixin<RadixTree> {
        }
    }
    type HKT<RadixTree extends NAryTree.Kind> = NAryTree.HKT<RadixTree, T.String>;
    namespace HKT {
        interface Static<RadixTree extends NAryTree.Kind> {
            static: HKT.Static<RadixTree>;
            ES6: HKT.Static<RadixTree> & {
                new (key: T.String, parent?: HKT<RadixTree> | null): HKT<RadixTree>;
                (key: T.String, parent?: HKT<RadixTree> | null): void;
            } & $.Class<HKT<RadixTree>>;
            clone: () => Static<RadixTree>['ES6'];
            is: (target: T.Any) => target is HKT<RadixTree>;
            hof: RadixTree.HigherOrderFunctions;
            root: <RadixTree extends NAryTree.Kind>() => HKT<RadixTree>;
        }
        interface Constructor<RadixTree extends NAryTree.Kind> extends HKT.Static<RadixTree> {
            (): $.Class<HKT<RadixTree>, [key: T.String, parent?: HKT<RadixTree> | null]> & HKT.Static<RadixTree>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'RadixTree'> {
    }
    interface Constructor extends HKT.Constructor<'RadixTree'> {
    }
    interface Class extends Constructor {
        Super: (<RadixTree extends NAryTree.Kind>() => $.Class<RadixTree.Template.Super<RadixTree>, [key: T.String, parent?: HKT<RadixTree> | null]>);
    }
}
declare let RadixTreeMixin: <RadixTree extends keyof NAryTree.KindToHKT<any>>() => $.Mixin<RadixTree.Template.Mixin<RadixTree>, RadixTree.Template.Super<RadixTree>>;
declare let RadixTreeMixinPlus: <RadixTree extends keyof NAryTree.KindToHKT<any>>() => $.Mixin<RadixTree.Template.MixinPlus<RadixTree>, RadixTree.Template.Super<RadixTree>>;
declare let RadixTree: RadixTree.Class;
interface RadixTree extends RadixTree.Template<'RadixTree'> {
}
export { RadixTree, RadixTreeMixin, RadixTreeMixinPlus, RadixTreeInternalKeys, };
export default RadixTree;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'RadixTree': RadixTree;
        }
    }
}
