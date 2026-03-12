import {Class} from '@packages/core/common/Class'
import {define, apply, apply_, placeholder} from '@packages/core/common'
import {trampoline} from '@packages/core/common/trampoline'
import * as V from '@packages/core/validator'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {NAryTree} from 'lib/DataStructure/NAryTree/NAryTree.branch0'
import {Tuple} from 'lib/DataStructure/Tuple'
import {Vector} from 'lib/DataStructure/Vector'

const SymbolBinaryTree = Symbol('BinaryTree<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTree {
  interface Class<TValue> extends NAryTree.Class {
    [SymbolBinaryTree]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>>
  extends
  BinaryTree.Class<TValue>, Fields.Template<TValue, TBinaryTree>, Methods.Template<TValue, TBinaryTree>
  {}

  namespace Fields {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>> extends NAryTree.Fields.Template<TBinaryTree> {
      children: Tuple<TBinaryTree, [left: TBinaryTree, right: TBinaryTree] | []>;

      value: TValue;
    }
  }

  namespace Methods {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>> extends NAryTree.Methods.Template<TBinaryTree> {
      isSentinel: (this: TBinaryTree) => this is BinaryTree.Sentinel.Template<TValue, TBinaryTree>;
      isNonSentinel: (this: TBinaryTree) => this is BinaryTree.NonSentinel.Template<TValue, TBinaryTree>;
      setLeft: (this: TBinaryTree, left: TBinaryTree) => void;
      setRight: (this: TBinaryTree, right: TBinaryTree) => void;
    }
  }

  namespace Sentinel {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>> extends BinaryTree.Template<TValue, TBinaryTree> {
      children: Tuple<TBinaryTree, []>;
    }
  }
  
  namespace NonSentinel {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>> extends BinaryTree.Template<TValue, TBinaryTree> {
      children: Tuple<TBinaryTree, [left: TBinaryTree, right: TBinaryTree]>;
    }
  }
}
interface BinaryTree<TValue> extends BinaryTree.Template<TValue, BinaryTree<TValue>>, Fluent.Template<BinaryTree<TValue>> {}
let BinaryTree = (function (Fluent) {
  let BinaryTree = <TValue = any>(TValue?: TValue) => {
    let BinaryTree = Class.extend_({Fluent, NAryTree})(_ => (
      Class.create(function (this: BinaryTree<TValue>, value: TValue, isSentinel: V.Bool = false) {
        (new (Fn(_.Fluent))).call(this);
        this.parent = null;
        if (isSentinel) {
          this.children = new (Tuple<BinaryTree<TValue>>()());
        } else {
          this.children = new (Tuple<BinaryTree<TValue>>()(sentinel, sentinel));
        }
        this.value = value;
      })
    ));
    BinaryTree.prototype.isSentinel = function (this) {
      return this === sentinel;
    }
    BinaryTree.prototype.isNonSentinel = function (this) {
      return this !== sentinel;
    }
    BinaryTree.prototype.setLeft = function (this, left) {
      if (this.isSentinel()) {
        throw new Error(`A sentinel cannot have children.`);
      }
      this.children[0] = left;
      left.parent = this;
    };
    BinaryTree.prototype.setRight = function (this, right) {
      if (this.isSentinel()) {
        throw new Error(`A sentinel cannot have children.`);
      }
      this.children[1] = right;
      right.parent = this;
    };
    BinaryTree.prototype.isLeaf = function (this) {
      if (this.children.array.length == 0) {
        return false;
      }
      return this.children.reduceL<V.Bool>((isLeaf, child) => isLeaf && child.isSentinel(), true);
    };
    BinaryTree.prototype.toLabel = function (this) {
      if (this.isSentinel()) {
        return 'null';
      }
      return `'${this.value}'`;
    };
    return BinaryTree;
  };
  return BinaryTree;
})(Fluent());
let sentinel = new (BinaryTree())(placeholder(), true);

export {BinaryTree}