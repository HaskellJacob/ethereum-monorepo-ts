import {
  AVLTreeExtension_Duplication as AVLTree,
} from 'lib/data-structure'
import * as $ from 'lib/$'
import * as T from 'lib/type'

interface OrderedMultiSetInternalKeys {
  readonly rootNode: unique symbol;
  readonly size: unique symbol;
  readonly recentHint: unique symbol;
}
const OrderedMultiSetInternalKeys = {
  rootNode: Symbol(),
  size: Symbol(),
  recentHint: Symbol(),
} as OrderedMultiSetInternalKeys;
let _ = OrderedMultiSetInternalKeys;

declare namespace OrderedMultiSet {
  interface Node<T0> extends AVLTree<T0> {}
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
class OrderedMultiSet<T0> {
  [_.rootNode]: OrderedMultiSet.Node<T0> | null = null;
  [_.size]: T.Int = 0;
  [_.recentHint]: OrderedMultiSet.Hint<T0> | null = null;
  constructor(values?: T0[]) {
    if (values) {
      values.forEach(value => {this.insert(value)});
    }
  }
  rootNode: OrderedMultiSet<T0>['rootNode'] = (
    ():
    OrderedMultiSet.Node<T0> | null =>
    this[_.rootNode]
  );
  size: OrderedMultiSet<T0>['size'] = (
    ():
    T.Int =>
    this[_.size]
  );
  containNode: OrderedMultiSet<T0>['containNode'] = (
    (node: OrderedMultiSet.Node<T0>):
    T.Bool => {
      let currentNode: OrderedMultiSet.Node<T0> | null = node;
      while (currentNode && currentNode !== this[_.rootNode]) {
        currentNode = currentNode.BinaryTree('_')('parent');
      }
      return !!currentNode;
    }
  );
  insert: OrderedMultiSet<T0>['insert'] = (
    (value: T0, hintNode: OrderedMultiSet.Node<T0> | null = this[_.rootNode]):
    OrderedMultiSet.Node<T0> => {
      let rootNode = this[_.rootNode];
      let node: OrderedMultiSet.Node<T0>;
      if (rootNode) {
        if (hintNode) {
          if (
            !(this.containNode(hintNode)) || 
            !(hintNode.findInsertionRange().contain(value))) {
            throw new Error;
          }
        } else {
          hintNode = rootNode;
        }
        node = hintNode.insert(value);
      } else {
        node = rootNode = this[_.rootNode] = new (AVLTree<T0>())(value);
      }
      this[_.size]++;
      return node;
    }
  );
  erase: OrderedMultiSet<T0>['erase'] = (
    (value: T0, hintNode: OrderedMultiSet.Node<T0> | null = this[_.rootNode]):
    OrderedMultiSet.Node<T0> | null => {
      let rootNode = this[_.rootNode];
      let node: OrderedMultiSet.Node<T0> | null = null;
      if (rootNode) {
        if (hintNode) {
          if (!this.containNode(hintNode)) {
            throw new Error;
          }
        } else {
          hintNode = rootNode;
        }
        if (hintNode.isLeaf())
          (node = this[_.rootNode], this[_.rootNode] = null);
        else
          node = hintNode.remove(value);
      }
      if (node)
        this[_.size] -= node.localSize();
      return node;
    }
  );
  inorderIterator: OrderedMultiSet<T0>['inorderIterator'] = (
    ():
    $.Iterator<OrderedMultiSet.Node<T0> | null> => {
      let rootNode = this[_.rootNode];
      if (rootNode) {
        return rootNode.inorderIterator();
      }
      return new $.Iterator.ES6(() => null, null).skip();
    }
  );
  iterator: OrderedMultiSet<T0>['iterator'] = this.inorderIterator;
  iterate: OrderedMultiSet<T0>['iterate'] = this.iterator;
  forEach: OrderedMultiSet<T0>['forEach'] = (
    (callback: (value: T0, thisArg: OrderedMultiSet<T0>) => void):
    void => {
      let rootNode = this[_.rootNode];
      if (rootNode) {
        rootNode.inorderTraverse(node => {
          callback(node.BinaryTree('_')('value'), this);
        });
      }
    }
  );
  sizeIterator: OrderedMultiSet<T0>['sizeIterator'] = (
    ():
    $.Iterator<[size: T.Int, node: OrderedMultiSet.Node<T0> | null, depth: T.Int]> => {
      type TAcc = [size: T.Int, node: OrderedMultiSet.Node<T0> | null, depth: T.Int];
      let rootNode = this[_.rootNode];
      if (rootNode) {
        return rootNode.sizeIterator() as $.Iterator<TAcc>;
      }
      let acc: TAcc = [0, null, 0];
      return new $.Iterator.ES6(() => acc, acc);
    }
  );

  static clone: () => typeof OrderedMultiSet = (
    () => {
      let NextOrderedMultiSet = class<T0> extends OrderedMultiSet<T0> {};
      return NextOrderedMultiSet;
    }
  );
}

export {OrderedMultiSet}
export default OrderedMultiSet;