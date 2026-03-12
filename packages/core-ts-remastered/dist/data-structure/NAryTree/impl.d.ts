import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface NAryTreeInternalKeys {
    readonly NAryTree: unique symbol;
    readonly value: unique symbol;
}
declare const NAryTreeInternalKeys: NAryTreeInternalKeys;
declare let _: NAryTreeInternalKeys;
declare namespace NAryTree {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<NAryTree extends NAryTree.Kind, T0> = KindToHKT<T0>[NAryTree];
    interface Template<NAryTree extends NAryTree.Kind, T0> extends NAryTree.Template.Super<NAryTree, T0>, NAryTree.Template.Mixin<NAryTree, T0> {
    }
    namespace Template {
        interface Mixin<NAryTree extends NAryTree.Kind, T0> {
            [_.NAryTree]: true;
            [_.value]: T0;
            NAryTree: (CallMethod<(<TKey extends keyof Mixin<NAryTree, T0>>(key: TKey) => Mixin<NAryTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<NAryTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<NAryTree, T0>;
            });
            constructor: $.Class<HKT<NAryTree, T0>, T.Any[]>;
            newNAryTree: (value: T0) => HKT<NAryTree, T0>;
            /** overridden */
            new: (value: T0) => HKT<NAryTree, T0>;
            clone: () => HKT<NAryTree, T0>;
            globalClone: () => HKT<NAryTree, T0>;
            /** abstract */
            localClone: () => [tree: HKT<NAryTree, T0>, connect: (tree: HKT<NAryTree, T0>, subtree: HKT<NAryTree, T0>, index: T.Int) => void];
            isRoot: () => T.Bool;
            isLeaf: () => T.Bool;
            breadthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
            depthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
            draw: (conf: {
                depth?: number;
                stringChildLink?: string;
                stringDepthHead?: string;
                stringDepthTail?: string;
            }, onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => void;
            drawThunk: (conf: {
                depth?: number;
                stringChildLink?: string;
                stringDepthHead?: string;
                stringDepthTail?: string;
            }, onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => $.Thunk<void>;
            size: () => T.Int;
            globalSize: () => T.Int;
            localSize: () => T.Int;
            toString: () => T.String;
            /** abstract */
            isNull: () => T.Bool;
            /** abstract */
            toLabel: () => [label: T.String][0];
            /** abstract */
            closestAscendant: () => [closestAscendant: HKT<NAryTree, T0> | null][0];
            /** abstract */
            closestDescendants: () => [closestDescendants: HKT<NAryTree, T0>[]][0];
        }
        interface Super<NAryTree extends NAryTree.Kind, T0> {
            ctorArgs: () => [value: T0];
        }
    }
    namespace HKT {
        interface Static<NAryTree extends NAryTree.Kind, T0 = T.Any> {
            static: HKT.Static<NAryTree, T0>;
            ES6: HKT.Static<NAryTree, T0> & {
                new <T0>(value: T0): HKT<NAryTree, T0>;
                <T0>(value: T0): void;
            };
            clone: () => ($.Class<HKT<NAryTree, T0>, [value: T0]> & HKT.Static<NAryTree, T0>);
            is: (target: T.Any) => target is HKT<NAryTree, T.Any>;
            hof: HKT.HigherOrderFunctions<NAryTree.Kind>;
        }
        interface Constructor<NAryTree extends NAryTree.Kind> extends HKT.Static<NAryTree> {
            <T0>(): $.Class<HKT<NAryTree, T0>, [value: T0]> & HKT.Static<NAryTree, T0>;
        }
        interface HigherOrderFunctions<NAryTree extends NAryTree.Kind> {
            reflect: <T0>() => $.Class.Transformer<$.Class<HKT<NAryTree, T0>, [value: T0]>>;
        }
    }
    interface Static extends HKT.Static<'NAryTree'> {
    }
    interface Constructor extends HKT.Constructor<'NAryTree'> {
    }
    interface Class extends Constructor {
        Super: <NAryTree extends NAryTree.Kind, T0>() => $.Class<NAryTree.Template.Super<NAryTree, T0>, [value: T0]>;
    }
}
declare let NAryTreeMixin: <NAryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<NAryTree.Template.Mixin<NAryTree, T0>, NAryTree.Template.Super<NAryTree, T0>>;
declare let NAryTree: NAryTree.Class;
interface NAryTree<T0> extends NAryTree.Template<'NAryTree', T0> {
}
export { NAryTree, NAryTreeMixin, NAryTreeInternalKeys };
export default NAryTree;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'NAryTree T0': NAryTree<T0>;
            'NAryTree': NAryTree<T0>;
        }
    }
}
