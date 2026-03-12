import { AVLTreeExtension_Duplication as AVLTree } from 'lib/data-structure';
import * as $ from 'lib/$';
import * as T from 'lib/type';
interface OrderedMultiSetInternalKeys {
    readonly rootNode: unique symbol;
    readonly size: unique symbol;
    readonly recentHint: unique symbol;
}
declare const OrderedMultiSetInternalKeys: OrderedMultiSetInternalKeys;
declare let _: OrderedMultiSetInternalKeys;
declare namespace OrderedMultiSet {
    interface Node<T0> extends AVLTree<T0> {
    }
    interface Hint<T0> {
        hintNode: OrderedMultiSet.Node<T0>;
        value: T0;
    }
}
interface OrderedMultiSet<T0> {
    rootNode: () => OrderedMultiSet.Node<T0> | null;
    size: () => T.Int;
    containNode: (node: OrderedMultiSet.Node<T0>) => T.Bool;
    insert: (value: T0, hintNode?: OrderedMultiSet.Node<T0> | null) => [insertedNode: OrderedMultiSet.Node<T0>][0];
    erase: (value: T0, hintNode?: OrderedMultiSet.Node<T0> | null) => [erasedNode: OrderedMultiSet.Node<T0> | null][0];
    iterate: OrderedMultiSet<T0>['iterator'];
    iterator: () => $.Iterator<[node: OrderedMultiSet.Node<T0> | null][0]>;
    inorderIterator: OrderedMultiSet<T0>['iterator'];
    forEach: (callback: (value: T0, thisArg: OrderedMultiSet<T0>) => void) => void;
    sizeIterator: () => $.Iterator<[size: T.Int, node: OrderedMultiSet.Node<T0> | null, depth: T.Int]>;
}
declare class OrderedMultiSet<T0> {
    [_.rootNode]: OrderedMultiSet.Node<T0> | null;
    [_.size]: T.Int;
    [_.recentHint]: OrderedMultiSet.Hint<T0> | null;
    constructor(values?: T0[]);
    rootNode: OrderedMultiSet<T0>['rootNode'];
    size: OrderedMultiSet<T0>['size'];
    containNode: OrderedMultiSet<T0>['containNode'];
    insert: OrderedMultiSet<T0>['insert'];
    erase: OrderedMultiSet<T0>['erase'];
    inorderIterator: OrderedMultiSet<T0>['inorderIterator'];
    iterator: OrderedMultiSet<T0>['iterator'];
    iterate: OrderedMultiSet<T0>['iterate'];
    forEach: OrderedMultiSet<T0>['forEach'];
    sizeIterator: OrderedMultiSet<T0>['sizeIterator'];
    static clone: () => typeof OrderedMultiSet;
}
export { OrderedMultiSet };
export default OrderedMultiSet;
