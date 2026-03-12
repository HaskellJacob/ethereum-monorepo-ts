export * from 'lib/data-structure/BinaryTree/impl';
import { BinaryTree } from 'lib/data-structure/BinaryTree/impl';
import { $Class } from 'lib/class';
interface BinaryTreeES6<T0> extends BinaryTree<T0> {
}
declare class BinaryTreeES6<T0> {
    constructor(value: T0);
    static innerClone: () => typeof BinaryTreeES6;
}
type BinaryTreeES6Class = (typeof BinaryTreeES6 & $Class<BinaryTree<unknown>, any[]> & {
    clone: () => BinaryTreeES6Class;
});
type $BinaryTreeES6<T0> = BinaryTreeES6<T0>;
declare let $BinaryTreeES6: BinaryTreeES6Class;
export { $BinaryTreeES6 as BinaryTree };
