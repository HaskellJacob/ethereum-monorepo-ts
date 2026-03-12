import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTreeExtension_Duplication, BinaryTreeExtension_Duplication_Mixin} from 'lib/data-structure/BinaryTree/Extension/Duplication/impl'
import {AVLTree, AVLTreeMixin, AVLTreeMixinPlus} from 'lib/data-structure/AVLTree/impl'
import {Array} from 'lib/data-structure/Array/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface AVLTreeExtensionInternalKeys {
  readonly AVLTreeExtension_Duplication: unique symbol;
}
const AVLTreeExtensionInternalKeys = {
  AVLTreeExtension_Duplication: Symbol(),
} as AVLTreeExtensionInternalKeys;
let _ = AVLTreeExtensionInternalKeys;

declare namespace AVLTreeExtension {
  type HKT<AVLTree extends NAryTree.Kind, T0> = NAryTree.HKT<AVLTree, T0>;

  interface Template<
    AVLTree extends NAryTree.Kind,
    T0
  > extends
  AVLTreeExtension.Template.Super<AVLTree, T0>,
  AVLTreeExtension.Template.Mixin<AVLTree, T0> {}

  namespace Template {
    interface Mixin<
      AVLTree extends NAryTree.Kind,
      T0
    > {
      [_.AVLTreeExtension_Duplication]: true;
      AVLTreeExtension_Duplication: (
        CallMethod<
          <TKey extends keyof Mixin<AVLTree, T0>>(key: TKey) => Mixin<AVLTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<AVLTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<AVLTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<AVLTree, T0>;
      clone: () => HKT<AVLTree, T0>;
    }

    interface Super<
      AVLTree extends NAryTree.Kind,
      T0
    > extends
    AVLTree.Template<AVLTree, T0>,
    BinaryTreeExtension_Duplication.Template<AVLTree, T0> {}

    interface MixinPlus<
      AVLTree extends NAryTree.Kind,
      T0
    > extends
    AVLTree.Template.MixinPlus<AVLTree, T0>,
    BinaryTreeExtension_Duplication.Template.Mixin<AVLTree, T0>,
    AVLTreeExtension.Template.Mixin<AVLTree, T0> {}
  }

  namespace HKT {
    interface Static<
      AVLTree extends NAryTree.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<AVLTree, T0>;
      ES6: HKT.Static<AVLTree, T0> & {
        new <T0>(value: T0): HKT<AVLTree, T0>;
        <T0>(value: T0): void;
      };
      clone: () => Static<AVLTree, T0>['ES6'];
      is: (target: T.Any) => target is HKT<AVLTree, T.Any>;
      hof: AVLTreeExtension.HigherOrderFunctions;
    }
    interface Constructor<
      AVLTree extends NAryTree.Kind
    > extends HKT.Static<AVLTree> {
      <T0>(): 
      $.Class<HKT<AVLTree, T0>, [value: T0]> &
      HKT.Static<AVLTree, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'AVLTreeExtension_Duplication'> {}
  interface Constructor extends HKT.Constructor<'AVLTreeExtension_Duplication'> {}
  interface Class extends Constructor {}
}

let AVLTreeExtensionMixin = (
  <AVLTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<AVLTreeExtension.Template.Mixin<AVLTree, T0>, AVLTreeExtension.Template.Super<AVLTree, T0>>(
    new $.Class(function (this) {
      this[_.AVLTreeExtension_Duplication] = true;
    }),
    AVLTreeExtension => {
      AVLTreeExtension.prototype.AVLTreeExtension_Duplication = callMethod(AVLTreeExtension, _) as typeof AVLTreeExtension['prototype']['AVLTreeExtension_Duplication'];

      let Static = AVLTreeExtension.prototype.AVLTreeExtension_Duplication.static;
      Static = AVLTreeExtension.prototype.AVLTreeExtension_Duplication.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<AVLTree, T.Any> => 
        target !== undefined && target !== null && target[_.AVLTreeExtension_Duplication] === true
      );

      AVLTreeExtension.prototype.new = function (this: AVLTreeExtension<T0>, value) {
        return newNAryTree(this, value) as HKT<AVLTree, T0>;
      };
      AVLTreeExtension.prototype.newNAryTree = function (this: AVLTreeExtension<T0>, value) {
        return this.AVLTree()('newNAryTree')(value) as HKT<AVLTree, T0>;
      };
      AVLTreeExtension.prototype.clone = function (this: AVLTreeExtension<T0>) {
        return this.BinaryTreeExtension_Duplication()('clone')() as HKT<AVLTree, T0>;
      };
      AVLTreeExtension.prototype.toLabel = function (this: AVLTreeExtension<T0>) {
        if (this.isNull()) {
          return 'null';
        }
        return `[${new Array.ES6(this.BinaryTreeExtension_Duplication('_')('values')).map(value => `'${value}'`)}]-${this.BinaryTreeExtension_Height('_')('height')}`;
      };
      return AVLTreeExtension;
    }
  )
);

let AVLTreeExtensionMixinPlus = (
  <AVLTree extends NAryTree.Kind, T0>():
  $.Mixin<AVLTreeExtension.Template.MixinPlus<AVLTree, T0>, NAryTree.Template.Super<AVLTree, T0>> =>
  $.applyL($.Mixin.identity<NAryTree.Template.Super<AVLTree, T0>>())
  ($.applyR(_ => $.Mixin.compose(AVLTreeMixinPlus<AVLTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinaryTreeExtension_Duplication_Mixin<AVLTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(AVLTreeExtensionMixin<AVLTree, T0>())(_)))
  (_ => _)
);

let AVLTreeExtension = (function (): AVLTreeExtension.Class {
  let AVLTreeExtension: AVLTreeExtension.Class;
  AVLTreeExtension = (
    <T0>() => {
      type AVLTree = 'AVLTreeExtension_Duplication';
      let AVLTreeExtension:
        $.Class<HKT<AVLTree, T0>, [value: T0]> &
        HKT.Static<AVLTree> & 
        {hof: AVLTreeExtension.HigherOrderFunctions};
      AVLTreeExtension = (function (): $.Class<HKT<AVLTree, T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTree.Super<AVLTree, T0>())
        ($.applyR(_ => AVLTreeExtensionMixinPlus<AVLTree, T0>()(_)))
        (_ => _);
      })() as typeof AVLTreeExtension;
      let cloneAVLTreeExtension = () => AVLTreeExtensionThunk<T0>();
      cloneAVLTreeExtension = () => {
        let NextAVLTreeExtension = AVLTreeExtensionThunk<T0>();
        let callMethod = NextAVLTreeExtension.prototype.AVLTreeExtension_Duplication;
        $.Class.clone(AVLTreeExtension, NextAVLTreeExtension);
        NextAVLTreeExtension.prototype.AVLTreeExtension_Duplication = callMethod;
        return NextAVLTreeExtension;
      };
      AVLTreeExtension.static = AVLTreeExtension.prototype.AVLTreeExtension_Duplication.static;
      AVLTreeExtension.static.static = AVLTreeExtension.static;
      AVLTreeExtension.static.ES6 = AVLTreeExtension as typeof AVLTreeExtension['ES6'];
      AVLTreeExtension.static.clone = cloneAVLTreeExtension as typeof AVLTreeExtension['clone'];
      AVLTreeExtension.static.hof = {};
      $.initializeProperties(AVLTreeExtension.static, AVLTreeExtension);
      return AVLTreeExtension;
    }
  ) as AVLTreeExtension.Constructor as AVLTreeExtension.Class;
  let AVLTreeExtensionThunk = AVLTreeExtension;
  
  let Static = AVLTreeExtension().static;
  $.initializeProperties(Static, AVLTreeExtension, 'ES6', 'clone', 'is', 'hof');
  
  return AVLTreeExtension;
})();

interface AVLTreeExtension<
  T0
> extends
AVLTreeExtension.Template<'AVLTreeExtension_Duplication', T0> {}

export {
  AVLTreeExtension as AVLTreeExtension_Duplication,
  AVLTreeExtensionMixin as AVLTreeExtension_Duplication_Mixin,
  AVLTreeExtensionMixinPlus as AVLTreeExtension_Duplication_MixinPlus,
  AVLTreeExtensionInternalKeys as AVLTreeExtension_Duplication_InternalKeys,
}
export default AVLTreeExtension;

import HKT = AVLTreeExtension.HKT;

let newNAryTree = (
  <T0>(thisArg: AVLTreeExtension<T.Any>, value: T0):
  AVLTreeExtension<T0> => 
  new (thisArg.constructor/* || AVLTreeExtension<T0>()*/)(value)
);

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'AVLTreeExtension_Duplication T0': AVLTreeExtension<T0>;
      'AVLTreeExtension_Duplication': AVLTreeExtension<T0>;
    }
  }
}