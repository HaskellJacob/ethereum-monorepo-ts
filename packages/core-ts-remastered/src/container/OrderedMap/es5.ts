import {
  AVLTree,
} from 'lib/data-structure'
import * as $ from 'lib/$'
import * as T from 'lib/type'

interface OrderedMapInternalKeys {
  readonly rootNode: unique symbol;
  readonly size: unique symbol;
}
const OrderedMapInternalKeys = {
  rootNode: Symbol(),
  size: Symbol(),
} as OrderedMapInternalKeys;
let _ = OrderedMapInternalKeys;

declare namespace OrderedMap {
  interface Node<T0, T1> extends AVLTree<[pair: [key: T0, value: T1]][0]> {}
  namespace Node {
    interface Constructor<T0, T1> {
      new <T0, T1>(pair: [key: T0, value: T1]): OrderedMap.Node<T0, T1>;
      prototype: OrderedMap.Node<T0, T1> & {constructor: Constructor<T0, T1>};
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
    prototype: OrderedMap<T0, T1> & {constructor: Constructor<T0, T1>};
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

let OrderedMap = (function OrderedMapThunk<T0, T1>(): OrderedMap.Constructor<T.Any, T.Any> {
  let OrderedMap: OrderedMap.Constructor<T0, T1>;
  OrderedMap = $.Constructor<new (pairs?: [key: T0, value: T1][]) => OrderedMap<T0, T1>>(
    function (this, pairs) {
      if (pairs) {
        pairs.forEach(pair => {this.insert(...pair)});
      }
    }
  ) as typeof OrderedMap;
  OrderedMap.prototype.constructor = OrderedMap;
  OrderedMap.prototype[_.rootNode] = null;
  OrderedMap.prototype[_.size] = 0;
  OrderedMap.prototype.rootNode = function (this: OrderedMap<T0, T1>) {
    return this[_.rootNode];
  };
  OrderedMap.prototype.size = function (this: OrderedMap<T0, T1>) {
    return this[_.size];
  };
  OrderedMap.prototype.containNode = function (this: OrderedMap<T0, T1>, node) {
    let currentNode: OrderedMap.Node<T0, T1> | null = node;
    while (currentNode && currentNode !== this[_.rootNode]) {
      currentNode = currentNode.BinaryTree('_')('parent');
    }
    return !!currentNode;
  };
  OrderedMap.prototype.insert = function (this: OrderedMap<T0, T1>, key, value, hintNode = this[_.rootNode]) {
    let rootNode = this[_.rootNode];
    let node: OrderedMap.Node<T0, T1>;
    if (rootNode) {
      if (hintNode) {
        
        if (
          !(this.containNode(hintNode)) || 
          !(hintNode.findInsertionRange().contain([key, value]))) {
          console.log({
            range: `${hintNode.findInsertionRange()}`
          })
          throw new Error;
        }
      } else {
        hintNode = rootNode;
      }
      node = hintNode.insert([key, value]);
    } else {
      node = rootNode = this[_.rootNode] = OrderedMap.static.newNode(key, value);
    }
    if (node.isNewlyInserted())
      this[_.size]++;
    return node;
  };
  OrderedMap.prototype.erase = function (this: OrderedMap<T0, T1>, key, hintNode = this[_.rootNode]) {
    let rootNode = this[_.rootNode];
    let node: OrderedMap.Node<T0, T1> | null = null;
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
        node = hintNode.remove(OrderedMap.static.newKeyPair(key));
    }
    if (node)
      this[_.size]--;
    return node;
  };
  OrderedMap.prototype.inorderIterator = function (this: OrderedMap<T0, T1>) {
    let rootNode = this[_.rootNode];
      if (rootNode) {
        return rootNode.inorderIterator();
      }
      return new $.Iterator.ES6(() => null, null).skip();

      let inorderTraverse: 
        (node: OrderedMap.Node<T0, T1> | null, acc?: OrderedMap.Node<T0, T1> | null, cont?: $.Iterator.Cont<OrderedMap.Node<T0, T1> | null>, brk?: T.Bool) => 
        $.Iterator<OrderedMap.Node<T0, T1> | null>;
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
  OrderedMap.prototype.iterate
    = OrderedMap.prototype.iterator
    = OrderedMap.prototype.inorderIterator;
  OrderedMap.prototype.forEach = function (this: OrderedMap<T0, T1>, callback) {
    let rootNode = this[_.rootNode];
    if (rootNode) {
      rootNode.inorderTraverse(node => {
        callback(...(node.BinaryTree('_')('value')), this);
      });
    }
  };
  OrderedMap.prototype.sizeIterator = function (this: OrderedMap<T0, T1>) {
    type TAcc = [size: T.Int, node: OrderedMap.Node<T0, T1> | null, depth: T.Int];
    let rootNode = this[_.rootNode];
    if (rootNode) {
      return rootNode.sizeIterator() as $.Iterator<TAcc>;
    }
    let acc: TAcc = [0, null, 0];
    return new $.Iterator.ES6(() => acc, acc);
    //
    let size:
      (node: OrderedMap.Node<T0, T1> | null, acc?: TAcc, cont?: $.Iterator.Cont<TAcc>, brk?: T.Bool) =>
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
  OrderedMap.prototype.find = function (this: OrderedMap<T0, T1>, key, hintNode = this[_.rootNode]) {
    let rootNode = this[_.rootNode];
    let node: OrderedMap.Node<T0, T1> | null = null;
    if (rootNode) {
      if (hintNode) {
        if (!this.containNode(hintNode)) {
          throw new Error;
        }
      } else {
        hintNode = rootNode;
      }
      node = hintNode.find(OrderedMap.static.newKeyPair(key));
    }
    return node;
  };
  OrderedMap.clone = OrderedMapThunk;
  OrderedMap.static = {
    less: ([key0], [key1]) => key0 < key1,
    Node: (function () {
      let Node = AVLTree<[key: T0, value: T1]>() as OrderedMap.Node.Constructor<T0, T1>;
      Node.prototype.less = () => $.Function.clone(OrderedMap.static.less);
      return 0 ||
      Node;
    })(),
    newNode: (
      <T0, T1>(key: T0, value: T1) => {
        let node = new (OrderedMap.static.Node)(OrderedMap.static.newPair(key, value));
        return 0 ||
        node;
      }
    ),
    newPair: (key, value) => [key, value],
    newKeyPair: (key) => OrderedMap.static.newPair(key, $.placeholder()),
  };
  return OrderedMap;
})();

export {OrderedMap}
export default OrderedMap;