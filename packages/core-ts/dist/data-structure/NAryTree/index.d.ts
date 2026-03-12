export * from 'lib/data-structure/NAryTree/impl';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { $Class } from 'lib/class';
interface NAryTreeES6<T0> extends NAryTree<T0> {
}
declare class NAryTreeES6<T0> {
    constructor(value: T0);
    static innerClone: () => typeof NAryTreeES6;
}
type NAryTreeES6Class = (typeof NAryTreeES6 & $Class<NAryTree<unknown>, any[]> & {
    clone: () => NAryTreeES6Class;
    reflect: <TClass extends $Class<NAryTree.HKT<NAryTree.Kind, unknown>>>(NAryTree: TClass) => TClass;
});
type $NAryTreeES6<T0> = NAryTreeES6<T0>;
declare let $NAryTreeES6: NAryTreeES6Class;
export { $NAryTreeES6 as NAryTree };
