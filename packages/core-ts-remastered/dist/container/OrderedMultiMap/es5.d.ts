import { AVLTreeExtension_Duplication as AVLTree } from 'lib/data-structure';
import * as $ from 'lib/$';
import * as T from 'lib/type';
interface OrderedMultiMapInternalKeys {
    readonly rootNode: unique symbol;
    readonly size: unique symbol;
}
declare const OrderedMultiMapInternalKeys: OrderedMultiMapInternalKeys;
declare let _: OrderedMultiMapInternalKeys;
declare namespace OrderedMultiMap {
    interface Node<T0, T1> extends AVLTree<[pair: [key: T0, value: T1]][0]> {
    }
    namespace Node {
        interface Constructor<T0, T1> {
            new <T0, T1>(pair: [key: T0, value: T1]): OrderedMultiMap.Node<T0, T1>;
            prototype: OrderedMultiMap.Node<T0, T1> & {
                constructor: Constructor<T0, T1>;
            };
        }
    }
}
interface OrderedMultiMap<T0, T1> {
    [_.rootNode]: OrderedMultiMap.Node<T0, T1> | null;
    [_.size]: T.Int;
    rootNode: () => OrderedMultiMap.Node<T0, T1> | null;
    size: () => T.Int;
    containNode: (node: OrderedMultiMap.Node<T0, T1>) => T.Bool;
    insert: (key: T0, value: T1, hintNode?: OrderedMultiMap.Node<T0, T1> | null) => [insertedNode: OrderedMultiMap.Node<T0, T1>][0];
    erase: (key: T0, hintNode?: OrderedMultiMap.Node<T0, T1> | null) => [erasedNode: OrderedMultiMap.Node<T0, T1> | null][0];
    iterate: OrderedMultiMap<T0, T1>['iterator'];
    iterator: () => $.Iterator<[node: OrderedMultiMap.Node<T0, T1> | null][0]>;
    inorderIterator: OrderedMultiMap<T0, T1>['iterator'];
    forEach: (callback: (key: T0, value: T1, thisArg: OrderedMultiMap<T0, T1>) => void) => void;
    sizeIterator: () => $.Iterator<[size: T.Int, node: OrderedMultiMap.Node<T0, T1> | null, depth: T.Int]>;
    find: (key: T0, hintNode?: OrderedMultiMap.Node<T0, T1> | null) => OrderedMultiMap.Node<T0, T1> | null;
}
declare namespace OrderedMultiMap {
    interface Constructor<T0, T1> {
        new <T0, T1>(pairs?: [key: T0, value: T1][]): OrderedMultiMap<T0, T1>;
        <T0, T1>(pairs?: [key: T0, value: T1][]): void;
        prototype: OrderedMultiMap<T0, T1> & {
            constructor: Constructor<T0, T1>;
        };
        clone: () => Constructor<T0, T1>;
        static: {
            less: (pair0: [key: T0, value: T1], pair1: [key: T0, value: T1]) => T.Bool;
            Node: OrderedMultiMap.Node.Constructor<T0, T1>;
            newNode: <T0, T1>(key: T0, value: T1) => OrderedMultiMap.Node<T0, T1>;
            newPair: <T0, T1>(key: T0, value: T1) => [key: T0, value: T1];
            newKeyPair: <T0, T1>(key: T0) => [key: T0, value: T1];
        };
    }
}
declare let OrderedMultiMap: OrderedMultiMap.Constructor<any, any>;
export { OrderedMultiMap };
export default OrderedMultiMap;
