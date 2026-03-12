import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { Array } from 'lib/primitive/ArrayProxy';
interface NAryTreeSymbols {
    readonly NAryTree: unique symbol;
    readonly value: unique symbol;
}
declare const NAryTreeSymbols: NAryTreeSymbols;
declare let _: NAryTreeSymbols;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'NAryTree': NAryTree<T0>;
            'NAryTree T0': NAryTree<T0>;
        }
    }
}
declare namespace NAryTree {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<NAryTree extends NAryTree.Kind, T0> = KindToHKT<T0>[NAryTree];
    interface Template<NAryTree extends NAryTree.Kind, T0> {
        [_.NAryTree]: true;
        [_.value]: T0;
        NAryTree: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
        draw: (conf: {
            depth?: number;
            stringChildLink?: string;
            stringDepthHead?: string;
            stringDepthTail?: string;
        }, onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => void;
        isRoot: () => T.Bool;
        isLeaf: () => T.Bool;
        breadthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
        depthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
        /** abstract */
        isNull: () => T.Bool;
        /** abstract */
        toLabel: () => [label: T.String][0];
        /** abstract */
        closestAscendant: () => [closestAscendant: HKT<NAryTree, T0> | null][0];
        /** abstract */
        closestDescendants: () => [closestDescendants: Array<HKT<NAryTree, T0>>][0];
    }
    namespace Super {
        interface Template<NAryTree extends NAryTree.Kind, T0> {
            value: () => T0;
            newNAryTree: <T0>(value: T0) => HKT<NAryTree, T0>;
        }
    }
    namespace Sub {
        interface Template<NAryTree extends NAryTree.Kind, T0> extends NAryTree.Super.Template<NAryTree, T0>, NAryTree.Template<NAryTree, T0> {
        }
    }
    interface Static {
        Super: <NAryTree extends NAryTree.Kind, T0>() => $Class<NAryTree.Super.Template<NAryTree, T0>, [value: T0]>;
        reflect: <T0>() => <TConstructor extends $Class<HKT<NAryTree.Kind, T0>, [value: T0]>>(NAryTree: TConstructor) => TConstructor;
        morphType: <NAryTree extends NAryTree.Kind, T0>(NAryTree: $Class<HKT<NAryTree, T0>, [value: T0]>) => <T1>() => $Class<HKT<NAryTree, T1>, [value: T1]>;
    }
}
declare let NAryTree: (<T0>() => $Class<NAryTree<T0>, [value: T0]>) & $NAryTree.Static;
interface NAryTree<T0> extends NAryTree.Sub.Template<'NAryTree', T0> {
}
declare let NAryTreeMixin: <NAryTree extends keyof $NAryTree.KindToHKT<any>, T0>() => $Mixin<$NAryTree.Template<NAryTree, T0>, $NAryTree.Super.Template<NAryTree, T0>>;
import $NAryTree = NAryTree;
export { NAryTree, NAryTreeMixin, NAryTreeSymbols };
