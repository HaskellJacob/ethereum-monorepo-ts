import { AVLTree } from 'lib/data-structure';
import * as $ from 'lib/$';
import * as T from 'lib/type';
interface OrderedSetInternalKeys {
    readonly rootNode: unique symbol;
    readonly size: unique symbol;
}
declare const OrderedSetInternalKeys: OrderedSetInternalKeys;
declare let _: OrderedSetInternalKeys;
declare namespace OrderedSet {
    interface Node<T0> extends AVLTree<T0> {
    }
}
interface OrderedSet<T0> {
    rootNode: () => OrderedSet.Node<T0> | null;
    size: () => T.Int;
    containNode: (node: OrderedSet.Node<T0>) => T.Bool;
    insert: (value: T0, hintNode?: OrderedSet.Node<T0> | null) => [insertedNode: OrderedSet.Node<T0>][0];
    erase: (value: T0, hintNode?: OrderedSet.Node<T0> | null) => [erasedNode: OrderedSet.Node<T0> | null][0];
    iterate: OrderedSet<T0>['iterator'];
    iterator: () => $.Iterator<[node: OrderedSet.Node<T0> | null][0]>;
    inorderIterator: OrderedSet<T0>['iterator'];
    forEach: (callback: (value: T0, thisArg: OrderedSet<T0>) => void) => void;
    sizeIterator: () => $.Iterator<[size: T.Int, node: OrderedSet.Node<T0> | null, depth: T.Int]>;
}
declare class OrderedSet<T0> {
    [_.rootNode]: OrderedSet.Node<T0> | null;
    [_.size]: T.Int;
    constructor(values?: T0[]);
    rootNode: OrderedSet<T0>['rootNode'];
    size: OrderedSet<T0>['size'];
    containNode: OrderedSet<T0>['containNode'];
    insert: OrderedSet<T0>['insert'];
    erase: OrderedSet<T0>['erase'];
    inorderIterator: OrderedSet<T0>['inorderIterator'];
    iterator: OrderedSet<T0>['iterator'];
    iterate: OrderedSet<T0>['iterate'];
    forEach: OrderedSet<T0>['forEach'];
    sizeIterator: OrderedSet<T0>['sizeIterator'];
    static clone: () => typeof OrderedSet;
}
export { OrderedSet };
export default OrderedSet;
