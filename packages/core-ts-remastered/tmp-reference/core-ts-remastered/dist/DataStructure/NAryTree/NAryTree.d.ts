import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { VectorES6 as Vector } from 'lib/DataStructure/Vector';
interface NAryTreeSymbols {
    readonly NAryTree: unique symbol;
}
declare const NAryTreeSymbols: NAryTreeSymbols;
declare let _: NAryTreeSymbols;
declare namespace NAryTree {
    interface Class {
        [_.NAryTree]: true;
    }
    interface Template<TNAryTree extends NAryTree.Class = NAryTree.Class> extends NAryTree.Class {
        draw: (this: TNAryTree, conf: Template.Draw.Config, onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => void;
        isRoot: (this: TNAryTree) => T.Bool;
        isLeaf: (this: TNAryTree) => T.Bool;
        breadthFirstSearch: (this: TNAryTree, callback: (tree: TNAryTree) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
        depthFirstSearch: (this: TNAryTree, callback: (tree: TNAryTree) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
        /** abstract */
        isNull: (this: TNAryTree) => T.Bool;
        /** abstract */
        toLabel: (this: TNAryTree) => [label: T.String][0];
        /** abstract */
        closestAscendant: (this: TNAryTree) => [closestAscendant: TNAryTree | null][0];
        /** abstract */
        closestDescendants: (this: TNAryTree) => [closestDescendants: Vector<TNAryTree>][0];
    }
    namespace Template {
        namespace Draw {
            interface Config {
                depth?: number;
                stringChildLink?: string;
                stringDepthHead?: string;
                stringDepthTail?: string;
            }
        }
    }
    type Constructor = C.Class<NAryTree> & C.Class<{}, []>;
    interface Static {
        reflect: <TConstructor extends C.Class<NAryTree>>(NAryTree: TConstructor) => TConstructor;
    }
    namespace Base {
        interface Template<TNAryTree extends NAryTree.Class = NAryTree> {
            newNAryTree: () => NAryTree;
        }
    }
    interface Base extends Base.Template {
    }
}
interface NAryTree extends NAryTree.Template<NAryTree>, NAryTree.Base.Template<NAryTree>, Fluent.Template<NAryTree>, Fluent.Base.Template<NAryTree> {
}
declare let NAryTreeMixin: C.Mixin<C.Class<NAryTree, any[]>, C.Class<NAryTree.Base, any[]>>;
declare let NAryTree: C.Class<NAryTree, any[]> & C.Class<{}, []> & NAryTree.Static;
export { NAryTree, NAryTreeMixin, NAryTreeSymbols };
