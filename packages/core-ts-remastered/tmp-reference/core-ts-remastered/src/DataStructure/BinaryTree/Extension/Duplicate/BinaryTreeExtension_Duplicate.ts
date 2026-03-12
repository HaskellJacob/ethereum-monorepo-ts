import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {Vector} from 'lib/DataStructure/Vector'

interface BinaryTreeExtension_Duplicate_Symbols {
  readonly BinaryTreeExtension_Duplicate: unique symbol;
  readonly TValue: unique symbol;
  readonly values: unique symbol;
}
const BinaryTreeExtension_Duplicate_Symbols = {
  BinaryTreeExtension_Duplicate: Symbol('BinaryTreeExtension_Duplicate<TValue>'),
  TValue: Symbol('TValue'),
  values: Symbol('values'),
} as BinaryTreeExtension_Duplicate_Symbols;
let _ = BinaryTreeExtension_Duplicate_Symbols;
let _0 = BinaryTreeSymbols;

declare namespace BinaryTreeExtension_Duplicate {
  interface Class<TValue>
  extends
  BinaryTree.Class<TValue> {
    [_.BinaryTreeExtension_Duplicate]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinaryTreeExtension_Duplicate.Class<TValue>,
  BinaryTree.Template<TValue, TBinaryTreeExtension> {
    BinaryTreeExtension_Duplicate: <TName extends keyof (typeof _)>(this: TBinaryTreeExtension, name: TName) => Template<TValue, TBinaryTreeExtension>[(typeof _)[TName]];
    [_.values]: Vector<TValue>;
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Duplicate<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> 
    extends
    BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {}
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface BinaryTreeExtension_Duplicate<TValue>
  extends 
  BinaryTreeExtension_Duplicate.Template<TValue, BinaryTreeExtension_Duplicate<TValue>>, BinaryTreeExtension_Duplicate.Base.Template<TValue, BinaryTreeExtension_Duplicate<TValue>>,
  Fluent.Template<BinaryTreeExtension_Duplicate<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Duplicate<TValue>> {
}
let BinaryTreeExtension_Duplicate_Mixin = <TValue>() => new C.Mixin<
  C.Class<BinaryTreeExtension_Duplicate<TValue>>, 
  C.Class<BinaryTreeExtension_Duplicate.Base<TValue>>
>(
  (SuperClass, enhanceThis) => {
    let BinaryTreeExtension_Duplicate = new C.Class<BinaryTreeExtension_Duplicate<TValue>>(
      function (this) {
        this[_.BinaryTreeExtension_Duplicate] = true;
        this[_.TValue] = U.placeholder();
        this[_.values] = new (Vector<TValue>())([this[_0.value]]);
      }
    );
    BinaryTreeExtension_Duplicate.prototype.BinaryTreeExtension_Duplicate = function (this, name) {
      return this[_[name]];
    };
    BinaryTreeExtension_Duplicate.prototype.setValue = function (this, value) {
      this[_.values].push(value);
      this[_0.value] = value;
    };
    BinaryTreeExtension_Duplicate.prototype.toLabel = function (this) {
      if (this.isNull()) {
        return 'null';
      }
      return `[${this[_.values].map(value => `'${value}'`)}]`;
    };
    BinaryTreeExtension_Duplicate.prototype.clone = function (this) {
      let clone: (tree: BinaryTreeExtension_Duplicate<TValue> | null) => [newTree: typeof tree][0];
      clone = U.define(f => (tree, clone = f()) => {
        if (tree && tree[_.values].length != 0) {
          let values = tree[_.values];
          let newTree = enhanceThis(tree).newBinaryTree(values[0]) as BinaryTreeExtension_Duplicate<TValue>;
          for (let i = 1, n = values.length; i ^ n; i++) {
            newTree.setValue(values[i]);
          }
          newTree.setLeft(clone(tree[_0.left]));
          newTree.setRight(clone(tree[_0.right]));
          return newTree;
        }
        return null;
      });
      let newTree = clone(this);
      if (!newTree) {
        throw new Error(`The tree cannot be cloned.`);
      }
      return newTree;
    };
    return BinaryTreeExtension_Duplicate;
  }
);
let BinaryTreeExtension_Duplicate = (function (): BinaryTreeExtension_Duplicate.Constructor & BinaryTreeExtension_Duplicate.Static {
  let BinaryTreeExtension_Duplicate: BinaryTreeExtension_Duplicate.Constructor;
  BinaryTreeExtension_Duplicate = <TValue>() => (function () {
    let BinaryTreeExtension_Duplicate: C.Class<BinaryTreeExtension_Duplicate<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinaryTreeExtension_Duplicate_Alias<typeof value>())(value);
    BinaryTreeExtension_Duplicate = (
      C.mix(BinaryTreeBase as C.Class<BinaryTree.Base.Template<TValue, BinaryTreeExtension_Duplicate<TValue>> & Fluent.Base.Template<BinaryTreeExtension_Duplicate<TValue>>, [value: TValue]>)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(),
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Duplicate_Mixin<TValue>(), 
      )
      .Class()
    );
    return BinaryTreeExtension_Duplicate;
  })();
  return P.Object.assign(BinaryTreeExtension_Duplicate, {

  });
})();
let BinaryTreeExtension_Duplicate_Alias = BinaryTreeExtension_Duplicate;

export {BinaryTreeExtension_Duplicate, BinaryTreeExtension_Duplicate_Mixin, BinaryTreeExtension_Duplicate_Symbols}