import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as D from 'lib/DataStructure'
//import {OrderedMap, OrderedMapSymbols} from 'lib/Container/OrderedMap/OrderedMap'
import {OrderedMap, OrderedMapSymbols} from '../OrderedMap'

interface AVLTreeAdaptorSymbols {
  readonly AVLTreeAdaptor: unique symbol;
  readonly tree: unique symbol;
  readonly size: unique symbol;
  readonly instantiationCount: unique symbol;
}
const AVLTreeAdaptorSymbols = {
  AVLTreeAdaptor: Symbol('AVLTreeAdaptor<TKey,TValue>'),
  tree: Symbol('tree'),
  size: Symbol('size'),
  instantiationCount: Symbol('instantiationCount'),
} as AVLTreeAdaptorSymbols;
let _ = AVLTreeAdaptorSymbols;

declare namespace AVLTreeAdaptor {
  interface Class
  extends
  OrderedMap.Adaptor.Class {
    [_.AVLTreeAdaptor]: true;
  }
  interface Template<TKey, TValue, TAdaptor extends AVLTreeAdaptor.Class = AVLTreeAdaptor.Class>
  extends
  AVLTreeAdaptor.Class,
  OrderedMap.Adaptor.Template<TKey, TValue, TAdaptor> {
    [_.tree]: D.AVLTree<[TKey, TValue]> | null;
    [_.size]: T.Int;
    equal: C.StrictWeakOrdering<TKey>;
  }
  type Constructor = <TKey, TValue>() => C.Class<AVLTreeAdaptor<TKey, TValue>, []>;
}
interface AVLTreeAdaptor<TKey, TValue>
extends
AVLTreeAdaptor.Template<TKey, TValue, AVLTreeAdaptor<TKey, TValue>> {
}
let AVLTreeAdaptor: AVLTreeAdaptor.Constructor;
AVLTreeAdaptor = <TKey, TValue>() => {
  let _0 = OrderedMapSymbols;
  let AVLTreeAdaptor = new C.Class<AVLTreeAdaptor<TKey, TValue>, []>(
    function (this) {
      this[_.AVLTreeAdaptor] = this[_0.OrderedMapAdaptor] = true;
      this[_.tree] = null;
      this[_.size] = 0;
    }
  );

  let AVLTree = D.AVLTree<[TKey, TValue]>();
  let instantiationCount: (tree: D.AVLTree) => T.Int;
  instantiationCount = tree => tree[_.instantiationCount];
  let setInstantiationCount: (tree: D.AVLTree, count: T.Int) => void;
  setInstantiationCount = (tree, count) => {tree[_.instantiationCount] = count};
  AVLTree.prototype.newBinaryTree = (
    U.apply(AVLTree.prototype.newBinaryTree)
    (newBinaryTree => function (this, value) {
      let tree = new C.Fn(newBinaryTree).apply(this, [value]) as D.AVLTree<typeof value>;
      setInstantiationCount(this, instantiationCount(this) + 1);
      setInstantiationCount(tree, 0);
      return tree;
    })
  );
  let newAVLTree: (key: TKey, value: TValue) => D.AVLTree<[TKey, TValue]>;
  newAVLTree = (key, value) => {
    let tree = new AVLTree([key, value]);
    setInstantiationCount(tree, 0);
    return tree;
  };

  AVLTreeAdaptor.prototype.less = (a, b) => a < b;
  AVLTreeAdaptor.prototype.equal = function (this: AVLTreeAdaptor<TKey, TValue>, a, b) {
    return !this.less(a, b) && !this.less(b, a);
  };
  AVLTreeAdaptor.prototype.put = function (this, key, value) {
    let tree = this[_.tree];
    if (tree) {
      let subtree = tree.findClosest([key, value]);
      if (!this.equal(subtree.BinaryTree('value')[0], key)) {
        subtree.insert([key, value]);
        this[_.size]++;
      }
    } else {
      this[_.tree] = tree = newAVLTree(key, value);
      tree.less = (a, b) => this.less(a[0], b[0]);
      this[_.size] = 1;
    }
  }
  AVLTreeAdaptor.prototype.get = function (this, key) {
    let tree = this[_.tree];
    if (!tree) {
      throw new Error('No key exists yet.');
    }
    let targetTree = tree.find([key, U.placeholder()]);
    if (!targetTree) {
      throw new Error(`No key is found for key=${key}.`);
    }
    return targetTree.BinaryTree('value')[1];
  };
  AVLTreeAdaptor.prototype.delete = function (this, key) {
    let tree = this[_.tree];
    if (!tree) {
      return null;
    } else {
      let targetTree: D.AVLTree<[TKey, TValue]> | null = null;
      if (this[_.size] == 1) {
        targetTree = tree.find([key, U.placeholder()]);
      } else {
        targetTree = tree.remove([key, U.placeholder()]);
      }
      if (targetTree) {
        if (--this[_.size] == 0) {
          this[_.tree] = null;
        }
        return targetTree.BinaryTree('value')[1];
      } else {
        return null;
      }
    }
  };
  AVLTreeAdaptor.prototype.size = function (this) {
    return this[_.size];
  };
  AVLTreeAdaptor.prototype.forEach = function (this, callback) {
    let tree = this[_.tree];
    if (tree) {
      tree.inorderTraverse(tree => {
        let [key, value] = tree.BinaryTree('value');
        callback(key, value);
      });
    }
  };
  return AVLTreeAdaptor;
};

export {AVLTreeAdaptor, AVLTreeAdaptorSymbols}