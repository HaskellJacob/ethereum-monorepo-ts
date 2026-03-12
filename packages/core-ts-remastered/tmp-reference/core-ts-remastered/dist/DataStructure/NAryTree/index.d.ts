import { NAryTree } from 'lib/DataStructure/NAryTree/NAryTree';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as C from 'lib/Common';
declare namespace NAryTreeES6 {
    interface Template<TNAryTree extends NAryTree.Class & Fluent.Class> extends NAryTree.Template<TNAryTree>, NAryTree.Base.Template<TNAryTree>, Fluent.Template<TNAryTree>, Fluent.Base.Template<TNAryTree> {
    }
}
interface NAryTreeES6 extends NAryTreeES6.Template<NAryTreeES6> {
}
declare class NAryTreeES6 {
    constructor();
    static clone: () => typeof NAryTreeES6;
    static mutate: (callback: (NAryTree: typeof NAryTreeES6) => void) => typeof NAryTreeES6;
    static reflect: <TNAryTreeClass extends C.Constructor<NAryTree.Template>>(NAryTree: TNAryTreeClass) => TNAryTreeClass;
}
export * from 'lib/DataStructure/NAryTree/NAryTree';
export { NAryTreeES6 };
