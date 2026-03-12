import {
  AVLTree,
} from 'lib/data-structure'
import * as $ from 'lib/$'
import * as T from 'lib/type'

interface OrderedSetInternalKeys {
  readonly rootNode: unique symbol;
  readonly size: unique symbol;
}
const OrderedSetInternalKeys = {
  rootNode: Symbol(),
  size: Symbol(),
} as OrderedSetInternalKeys;
let _ = OrderedSetInternalKeys;

declare namespace OrderedSet {
  interface Node<T0> extends AVLTree<T0> {}
}
interface OrderedSet<T0> {
  [_.rootNode]: OrderedSet.Node<T0> | null;
  [_.size]: T.Int;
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
declare namespace OrderedSet {
  interface Constructor<T0> {
    new <T0>(values?: T0[]): OrderedSet<T0>;
    prototype: OrderedSet<T0> & {constructor: Constructor<T0>};
    clone: () => Constructor<T0>;
  }
}

let OrderedSet = (function OrderedSetThunk<T0>(): OrderedSet.Constructor<T.Any> {
  let OrderedSet: OrderedSet.Constructor<T0>;
  OrderedSet = $.Constructor<new (values?: T0[]) => OrderedSet<T0>>(
    function (this, values) {
      if (values) {
        values.forEach(value => {this.insert(value)});
      }
    }
  ) as typeof OrderedSet;
  OrderedSet.prototype.constructor = OrderedSet;
  OrderedSet.prototype[_.rootNode] = null;
  OrderedSet.prototype[_.size] = 0;
  OrderedSet.prototype.rootNode = function (this: OrderedSet<T0>) {
    return this[_.rootNode];
  };
  OrderedSet.prototype.size = function (this: OrderedSet<T0>) {
    return this[_.size];
  };
  OrderedSet.prototype.containNode = function (this: OrderedSet<T0>, node) {
    let currentNode: OrderedSet.Node<T0> | null = node;
    while (currentNode && currentNode !== this[_.rootNode]) {
      currentNode = currentNode.BinaryTree('_')('parent');
    }
    return !!currentNode;
  };
  OrderedSet.prototype.insert = function (this: OrderedSet<T0>, value, hintNode = this[_.rootNode]) {
    let rootNode = this[_.rootNode];
    let node: OrderedSet.Node<T0>;
    if (rootNode) {
      if (hintNode) {
        if (
          !(this.containNode(hintNode)) || 
          !(hintNode.findInsertionRange().contain(value))) {
          console.log({
            range: `${hintNode.findInsertionRange()}`
          })
          throw new Error;
        }
      } else {
        hintNode = rootNode;
      }
      node = hintNode.insert(value);
    } else {
      node = rootNode = this[_.rootNode] = new (AVLTree<T0>())(value);
    }
    if (node.isNewlyInserted())
      this[_.size]++;
    return node;
  };
  OrderedSet.prototype.erase = function (this: OrderedSet<T0>, value, hintNode = this[_.rootNode]) {
    let rootNode = this[_.rootNode];
    let node: OrderedSet.Node<T0> | null = null;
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
      this[_.size]--;
    return node;
  };
  OrderedSet.prototype.inorderIterator = function (this: OrderedSet<T0>) {
    let rootNode = this[_.rootNode];
      if (rootNode) {
        return rootNode.inorderIterator();
      }
      return new $.Iterator.ES6(() => null, null).skip();

      let inorderTraverse: 
        (node: OrderedSet.Node<T0> | null, acc?: OrderedSet.Node<T0> | null, cont?: $.Iterator.Cont<OrderedSet.Node<T0> | null>, brk?: T.Bool) => 
        $.Iterator<OrderedSet.Node<T0> | null>;
      inorderTraverse = $.Iterator.Y(inorderTraverse => (node, acc = node, cont = _ => _, brk = false) => {
        if (brk)
          return 0 ||
          new $.Iterator.ES6(() => cont(acc), acc).skip();
        if (node) {
          let nextNode = node.inorderSuccessor();
          return 0 ||
          new $.Iterator.ES6(() => inorderTraverse(nextNode, nextNode || acc, cont, !nextNode), node);
        }
        return 0 ||
        new $.Iterator.ES6(() => inorderTraverse(node, acc, cont, true), acc).skip();
      });
      //return inorderTraverse(this.rootNode ? this.rootNode.inorderMin() : null);
      inorderTraverse = $.Iterator.Y(inorderTraverse => (node, acc = node, cont = _ => _, brk = false) => {
        if (brk)
          return 0 ||
          new $.Iterator.ES6(() => cont(acc), acc).skip();
        if (node) {
          cont = $.applyL(cont)(cont => acc => (
            new $.Iterator.ES6(() => inorderTraverse(node.BinaryTree('_')('right'), acc, cont), acc).skip()
          ));
          cont = $.applyL(cont)(cont => acc => (
            acc = node,
            new $.Iterator.ES6(() => inorderTraverse(node, acc, cont, true), acc)
          ));
          cont = $.applyL(cont)(cont => acc => (
            new $.Iterator.ES6(() => inorderTraverse(node.BinaryTree('_')('left'), acc, cont), acc).skip()
          ));
          return 0 ||
          new $.Iterator.ES6(() => inorderTraverse(node, acc, cont, true), acc).skip();
        }
        return 0 ||
        new $.Iterator.ES6(() => inorderTraverse(node, acc, cont, true), acc).skip();
      });
      return inorderTraverse(this[_.rootNode]);
  };
  OrderedSet.prototype.iterate
    = OrderedSet.prototype.iterator
    = OrderedSet.prototype.inorderIterator;
  OrderedSet.prototype.forEach = function (this: OrderedSet<T0>, callback) {
    let rootNode = this[_.rootNode];
    if (rootNode) {
      rootNode.inorderTraverse(node => {
        callback(node.BinaryTree('_')('value'), this);
      });
    }
  };
  OrderedSet.prototype.sizeIterator = function (this: OrderedSet<T0>) {
    type TAcc = [size: T.Int, node: OrderedSet.Node<T0> | null, depth: T.Int];
    let rootNode = this[_.rootNode];
    if (rootNode) {
      return rootNode.sizeIterator() as $.Iterator<TAcc>;
    }
    let acc: TAcc = [0, null, 0];
    return new $.Iterator.ES6(() => acc, acc);
    //
    let size:
      (node: OrderedSet.Node<T0> | null, acc?: TAcc, cont?: $.Iterator.Cont<TAcc>, brk?: T.Bool) =>
      $.Iterator<TAcc>;
    size = $.Iterator.Y(size => (node, acc = [0, node, 0], cont = _ => _, brk = false) => {
      if (brk)
        return 0 ||
        new $.Iterator.ES6(() => cont(acc), acc).skip();
      if (node) {
        let depth = acc[2];
        cont = $.applyL(cont)(cont => acc => (
          acc = [acc[0], acc[1], depth + 1],
          new $.Iterator.ES6(() => size(node.BinaryTree('_')('right'), acc, cont), acc).skip()
        ));
        cont = $.applyL(cont)(cont => acc => (
          acc = [acc[0], acc[1], depth + 1],
          new $.Iterator.ES6(() => size(node.BinaryTree('_')('left'), acc, cont), acc).skip()
        ));
        cont = $.applyL(cont)(cont => acc => (
          acc = [acc[0] + 1, node, depth],
          new $.Iterator.ES6(() => size(node, acc, cont, true), acc)
        ));
      }
      return 0 ||
      new $.Iterator.ES6(() => size(node, acc, cont, true), acc).skip();
    });
    return size(this[_.rootNode]);
  };
  OrderedSet.clone = OrderedSetThunk;
  return OrderedSet;
})();

export {OrderedSet}
export default OrderedSet;