import { AVLTree } from 'lib/data-structure';
import * as $ from 'lib/$';
import * as T from 'lib/type';
interface OrderedMapInternalKeys {
    readonly rootNode: unique symbol;
    readonly size: unique symbol;
}
declare const OrderedMapInternalKeys: OrderedMapInternalKeys;
declare let _: OrderedMapInternalKeys;
declare namespace OrderedMap {
    interface Node<T0, T1> extends AVLTree<[pair: [key: T0, value: T1]][0]> {
    }
    namespace Node {
        interface Constructor<T0, T1> {
            new <T0, T1>(pair: [key: T0, value: T1]): OrderedMap.Node<T0, T1>;
            prototype: OrderedMap.Node<T0, T1> & {
                constructor: Constructor<T0, T1>;
            };
        }
    }
}
interface OrderedMap<T0, T1> {
    [_.rootNode]: OrderedMap.Node<T0, T1> | null;
    [_.size]: T.Int;
    rootNode: () => OrderedMap.Node<T0, T1> | null;
    size: () => T.Int;
    containNode: (node: OrderedMap.Node<T0, T1>) => T.Bool;
    insert: (key: T0, value: T1, hintNode?: OrderedMap.Node<T0, T1> | null) => [insertedNode: OrderedMap.Node<T0, T1>][0];
    erase: (key: T0, hintNode?: OrderedMap.Node<T0, T1> | null) => [erasedNode: OrderedMap.Node<T0, T1> | null][0];
    iterate: OrderedMap<T0, T1>['iterator'];
    iterator: () => $.Iterator<[node: OrderedMap.Node<T0, T1> | null][0]>;
    inorderIterator: OrderedMap<T0, T1>['iterator'];
    forEach: (callback: (key: T0, value: T1, thisArg: OrderedMap<T0, T1>) => void) => void;
    sizeIterator: () => $.Iterator<[size: T.Int, node: OrderedMap.Node<T0, T1> | null, depth: T.Int]>;
    find: (key: T0, hintNode?: OrderedMap.Node<T0, T1> | null) => OrderedMap.Node<T0, T1> | null;
}
declare namespace OrderedMap {
    interface Constructor<T0, T1> {
        new <T0, T1>(pairs?: [key: T0, value: T1][]): OrderedMap<T0, T1>;
        <T0, T1>(pairs?: [key: T0, value: T1][]): void;
        prototype: OrderedMap<T0, T1> & {
            constructor: Constructor<T0, T1>;
        };
        clone: () => Constructor<T0, T1>;
        static: {
            less: (pair0: [key: T0, value: T1], pair1: [key: T0, value: T1]) => T.Bool;
            Node: OrderedMap.Node.Constructor<T0, T1>;
            newNode: <T0, T1>(key: T0, value: T1) => OrderedMap.Node<T0, T1>;
            newPair: <T0, T1>(key: T0, value: T1) => [key: T0, value: T1];
            newKeyPair: <T0, T1>(key: T0) => [key: T0, value: T1];
        };
    }
}
declare let OrderedMap: OrderedMap.Constructor<any, any>;
export { OrderedMap };
export default OrderedMap;
