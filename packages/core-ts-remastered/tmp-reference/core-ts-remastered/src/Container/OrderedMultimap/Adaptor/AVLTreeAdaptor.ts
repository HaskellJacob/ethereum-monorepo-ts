import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as D from 'lib/DataStructure'
import {OrderedMultimap, OrderedMultimapSymbols} from '../OrderedMultimap'

interface AVLTreeAdaptorSymbols {
  readonly AVLTreeAdaptor: unique symbol;
  readonly tree: unique symbol;
  readonly size: unique symbol;
}
const AVLTreeAdaptorSymbols = {
  AVLTreeAdaptor: Symbol('AVLTreeAdaptor<TKey,TValue>'),
  tree: Symbol('tree'),
  size: Symbol('size'),
} as AVLTreeAdaptorSymbols;
let _ = AVLTreeAdaptorSymbols;

declare namespace AVLTreeAdaptor {
  interface Class
  extends
  OrderedMultimap.Adaptor.Class {
    [_.AVLTreeAdaptor]: true;
  }
  interface Template<TKey, TValue, TAdaptor extends AVLTreeAdaptor.Class = AVLTreeAdaptor.Class>
  extends
  AVLTreeAdaptor.Class,
  OrderedMultimap.Adaptor.Template<TKey, TValue, TAdaptor> {
    [_.tree]: D.AVLTreeExtension_Duplicate<[TKey, TValue]> | null;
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
  let _0 = OrderedMultimapSymbols;
  let AVLTreeAdaptor = new C.Class<AVLTreeAdaptor<TKey, TValue>, []>(
    function (this) {
      this[_.AVLTreeAdaptor] = this[_0.OrderedMultimapAdaptor] = true;
      this[_.tree] = null;
      this[_.size] = 0;
    }
  );

  let AVLTree = D.AVLTreeExtension_Duplicate<[TKey, TValue]>();
  let newAVLTree: (key: TKey, value: TValue) => D.AVLTreeExtension_Duplicate<[TKey, TValue]>;
  newAVLTree = (key, value) => {
    let tree = new AVLTree([key, value]);
    return tree;
  };

  AVLTreeAdaptor.prototype.less = (a, b) => a < b;
  AVLTreeAdaptor.prototype.equal = function (this: AVLTreeAdaptor<TKey, TValue>, a, b) {
    return !this.less(a, b) && !this.less(b, a);
  };
  AVLTreeAdaptor.prototype.put = function (this, key, value) {
    let tree = this[_.tree];
    if (tree) {
      tree.insert([key, value]);
      this[_.size]++;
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
    return targetTree.BinaryTreeExtension_Duplicate('values').map(_ => _[1]).Vector('array');
  };
  AVLTreeAdaptor.prototype.delete = function (this, key) {
    let tree = this[_.tree];
    if (!tree) {
      return [];
    } else {
      let targetTree: D.AVLTreeExtension_Duplicate<[TKey, TValue]> | null = null;
      targetTree = U.tryCatch(
        () => tree!.remove([key, U.placeholder()]),
        removedTree => removedTree,
        () => tree!.find([key, U.placeholder()])
      );
      if (targetTree) {
        if ((this[_.size] -= targetTree.BinaryTreeExtension_Duplicate('values').length) == 0) {
          this[_.tree] = null;
        }
        return targetTree.BinaryTreeExtension_Duplicate('values').map(_ => _[1]).Vector('array');
      } else {
        return [];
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
        let [key] = tree.BinaryTree('value');
        let values = tree.BinaryTreeExtension_Duplicate('values').map(_ => _[1]);
        values.forEach(value => callback(key, value));
      });
    }
  };
  return AVLTreeAdaptor;
};

export {AVLTreeAdaptor, AVLTreeAdaptorSymbols}