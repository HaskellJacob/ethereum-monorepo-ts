import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {Array} from 'lib/data-structure/Array/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface RadixTreeInternalKeys {
  readonly RadixTree: unique symbol;
  readonly keyPrefix: unique symbol;
  readonly parent: unique symbol;
  readonly children: unique symbol;
}
const RadixTreeInternalKeys = {
  RadixTree: Symbol(),
  keyPrefix: Symbol(),
  parent: Symbol(),
  children: Symbol(),
} as RadixTreeInternalKeys;
let _ = RadixTreeInternalKeys;

declare namespace RadixTree {
  interface Template<
    RadixTree extends NAryTree.Kind
  > extends
  RadixTree.Template.Super<RadixTree>,
  RadixTree.Template.Mixin<RadixTree> {}

  namespace Template {
    interface Mixin<
      RadixTree extends NAryTree.Kind
    > {
      [_.RadixTree]: true;
      [_.keyPrefix]: T.String;
      [_.parent]: HKT<RadixTree> | null;
      [_.children]: HKT<RadixTree>[];
      RadixTree: (
        CallMethod<
          <TKey extends keyof Mixin<RadixTree>>(key: TKey) => Mixin<RadixTree>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<RadixTree>[(typeof _)[TInternalKey]]
        > & {
          static: HKT.Static<RadixTree>;
        }
      );
      newNAryTree: (key: T.String) => NAryTree.HKT<RadixTree, T.String>;
      ctorArgs: () => [key: T.String];
      shouldOmitBlankPrefix: () => T.Bool;

      insert: (key: T.String) => [treeInserted: HKT<RadixTree>][0];
      getRoot: () => HKT<RadixTree>;
      find_: (keyPrefix: T.String) => [subtree: HKT<RadixTree> | null][0];
      _find: (keyPrefix: T.String) => [subtree: HKT<RadixTree> | null][0];
      find: (key: T.String) => [leaf: HKT<RadixTree> | null][0];
      findPrefixMatches: (keyPrefix: T.String, limit?: T.Int) => [prefixMatches: T.String[]][0];
      computeKey: () => [key: T.String][0];
      remove: (key: T.String) => [treeRemoved: HKT<RadixTree> | null][0];
    }

    interface Super<
      RadixTree extends NAryTree.Kind
    > extends
    NAryTree.Template<RadixTree, T.String> {
      parent: () => HKT<RadixTree> | null;
    }

    interface MixinPlus<
      RadixTree extends NAryTree.Kind
    > extends
    NAryTree.Template.Mixin<RadixTree, T.String>,
    RadixTree.Template.Mixin<RadixTree> {}
  }

  type HKT<RadixTree extends NAryTree.Kind> = NAryTree.HKT<RadixTree, T.String>;
  namespace HKT {
    interface Static<
      RadixTree extends NAryTree.Kind
    > {
      static: HKT.Static<RadixTree>;
      ES6: HKT.Static<RadixTree> & {
        new (key: T.String, parent?: HKT<RadixTree> | null): HKT<RadixTree>;
        (key: T.String, parent?: HKT<RadixTree> | null): void;
      } & $.Class<HKT<RadixTree>>;
      clone: () => Static<RadixTree>['ES6'];
      is: (target: T.Any) => target is HKT<RadixTree>;
      hof: RadixTree.HigherOrderFunctions;
      root: <RadixTree extends NAryTree.Kind>() => HKT<RadixTree>;
    }
    interface Constructor<
      RadixTree extends NAryTree.Kind
    > extends HKT.Static<RadixTree> {
      (): 
      $.Class<HKT<RadixTree>, [key: T.String, parent?: HKT<RadixTree> | null]> &
      HKT.Static<RadixTree>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'RadixTree'> {}
  interface Constructor extends HKT.Constructor<'RadixTree'> {}
  interface Class extends Constructor {
    Super: (
      <RadixTree extends NAryTree.Kind>() => 
      $.Class<RadixTree.Template.Super<RadixTree>, [key: T.String, parent?: HKT<RadixTree> | null]>
    );
  }
}

let RadixTreeMixin = (
  <RadixTree extends NAryTree.Kind>() =>
  new $.Mixin<RadixTree.Template.Mixin<RadixTree>, RadixTree.Template.Super<RadixTree>>(
    $.memoize(RadixTree => (
      new $.Class(function (this) {
        this[_.RadixTree] = true;
        this[_.keyPrefix] = this.ctorArgs()[0];
        let parent = this.parent();
        this.parent = RadixTree().prototype.parent;
        if (parent)
          (parent as HKT<'RadixTree'>)[_.children].push(this as HKT<'RadixTree'>);
        this[_.parent] = parent;
        this[_.children] = [];
      })
    )),
    RadixTree => {
      RadixTree.prototype.RadixTree = callMethod(RadixTree, _) as typeof RadixTree['prototype']['RadixTree'];

      let Static = RadixTree.prototype.RadixTree.static;
      Static = RadixTree.prototype.RadixTree.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<RadixTree> => 
        target !== undefined && target !== null && target[_.RadixTree] === true
      );

      RadixTree.prototype.new = function (this: HKT<'RadixTree'>, value) {
        return newNAryTree(this, value) as NAryTree.HKT<RadixTree, T.String>;
      };
      RadixTree.prototype.newNAryTree = function (this: HKT<'RadixTree'>, value) {
        return this.NAryTree()('newNAryTree')(value) as NAryTree.HKT<RadixTree, T.String>;
      };
      RadixTree.prototype.parent = function (this: HKT<'RadixTree'>) {
        return this[_.parent] as HKT<RadixTree>;
      };
      RadixTree.prototype.shouldOmitBlankPrefix = () => true;
      RadixTree.prototype.insert = function (this: HKT<'RadixTree'>, key) {
        let detachFromParent: (tree: HKT<'RadixTree'>) => void;
        detachFromParent = tree => {
          let parent: HKT<'RadixTree'> | null = null;
          if (parent = tree[_.parent]) {
            let iTree = parent[_.children].findIndex(child => child === tree);
            if (iTree != -1) {
              parent[_.children].splice(iTree, 1);
            }
          }
        }
        let insert: (tree: HKT<'RadixTree'>, key: T.String) => HKT<'RadixTree'>;
        insert = $.Y(insert => (tree, key) => {
          let child = tree[_.children].find(child => child[_.keyPrefix] !== '' && findSubstringIndex(child[_.keyPrefix], key) != -1);
          if (child) {
            if (child[_.keyPrefix] === key) {
              return tree;
            }
            detachFromParent(child);
            let iSubstring = findSubstringIndex(child[_.keyPrefix], key);
            let root = newRadixTree(tree, key.substring(0, iSubstring + 1), child[_.parent]);
            child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
            if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
              child[_.children].forEach(child => {
                child[_.parent] = root;
                root[_.children].push(child);
              });
            } else {
              child[_.parent] = root;
              root[_.children].push(child);
            }
  
            return insert(root, key.substring(iSubstring + 1));
          }
          child = tree[_.children].find(child => child[_.keyPrefix] !== '' && findSubstringIndex(key, child[_.keyPrefix]) != -1);
          if (child) {
            if (child[_.keyPrefix] === key) {
              return tree;
            }
            detachFromParent(child);
            let iSubstring = findSubstringIndex(key, child[_.keyPrefix]);
            let root = newRadixTree(tree, key.substring(0, iSubstring + 1), child[_.parent]);
            child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
            if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
              child[_.children].forEach(child => {
                child[_.parent] = root;
                root[_.children].push(child);
              });
            } else {
              child[_.parent] = root;
              root[_.children].push(child);
            }
            return insert(root, key.substring(iSubstring + 1));
          }
          return newRadixTree(tree, key, tree);
        });
        insert = $.Y.trampoline(
          $.Y.Gen_tailrec((insert, [tree, key]) => {
            let child = tree[_.children].find(child => child[_.keyPrefix] !== '' && findSubstringIndex(child[_.keyPrefix], key) != -1);
            if (child) {
              if (child[_.keyPrefix] === key) {
                return 0 ||
                tree;
              }
              detachFromParent(child);
              let iSubstring = findSubstringIndex(child[_.keyPrefix], key);
              let root = newRadixTree(tree, key.substring(0, iSubstring + 1), child.parent());
              child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
              if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
                child[_.children].forEach(child => {
                  child[_.parent] = root;
                  root[_.children].push(child);
                });
              } else {
                child[_.parent] = root;
                root[_.children].push(child);
              }
              return 0 ||
              insert(root, key.substring(iSubstring + 1));
            }
            child = tree[_.children].find(child => child[_.keyPrefix] !== '' && findSubstringIndex(key, child[_.keyPrefix]) != -1);
            if (child) {
              if (child[_.keyPrefix] === key) {
                return 0 ||
                tree;
              }
              detachFromParent(child);
              let iSubstring = findSubstringIndex(key, child[_.keyPrefix]);
              let root = newRadixTree(tree, key.substring(0, iSubstring + 1), child.parent());
              child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
              if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
                child[_.children].forEach(child => {
                  child[_.parent] = root;
                  root[_.children].push(child);
                });
              } else {
                child[_.parent] = root;
                root[_.children].push(child);
              }
              return 0 ||
              insert(root, key.substring(iSubstring + 1));
            }
            return newRadixTree(tree, key, tree);
          })
        );
        return insert(this.getRoot(), key) as HKT<RadixTree>;
      };
      RadixTree.prototype.getRoot = function (this: HKT<'RadixTree'>) {
        let root = this;
        let pointer = root.parent();
        while (pointer) {
          root = pointer;
          pointer = pointer.parent();
        }
        return root as HKT<RadixTree>;
      };
      RadixTree.prototype.find_ = function (this: HKT<'RadixTree'>, keyPrefix) {
        let find: (tree: HKT<'RadixTree'>, keyPrefix: T.String) => HKT<'RadixTree'> | null;
        find = $.Y(find => (tree, keyPrefix) => {
          if (keyPrefix === '') {
            return tree;
          }
          let iSubstring = 0;
          let subtree: HKT<'RadixTree'> | null = null;
          for (let i = 0, n = tree[_.children].length; i ^ n; i++) {
            let child = tree[_.children][i];
            iSubstring = findSubstringIndex(keyPrefix, child[_.keyPrefix]);
            if (iSubstring != -1) {
              subtree = child;
              break;
            }
          }
          if (subtree) {
            return find(subtree, keyPrefix.substring(iSubstring + 1));
          }
          let prefixMatch: HKT<'RadixTree'> | null = null;
          for (let i = 0, n = tree[_.children].length; i ^ n; i++) {
            let child = tree[_.children][i];
            iSubstring = findSubstringIndex(child[_.keyPrefix], keyPrefix);
            if (iSubstring != -1) {
              prefixMatch = child;
              break;
            }
          }
          return prefixMatch;
        });
        return find(this.getRoot(), keyPrefix) as HKT<RadixTree>;
      };
      RadixTree.prototype._find = function (this: HKT<'RadixTree'>, keyPrefix) {
        let find: (tree: HKT<'RadixTree'>, keyPrefix: T.String) => HKT<'RadixTree'> | null;
        find = $.Y(find => (tree, keyPrefix) => {
          if (keyPrefix === '') {
            if (tree[_.children].length != 0) {
              for (let i = 0, n = tree[_.children].length; i ^ n; i++) {
                let child = tree[_.children][i];
                if (child[_.keyPrefix] === '') {
                  return child;
                }
              }
            }
            return tree;
          }
          let iSubstring = -1;
          let subtree: HKT<'RadixTree'> | null = null;
          for (let i = 0, n = tree[_.children].length; i ^ n; i++) {
            let child = tree[_.children][i];
            iSubstring = findSubstringIndex(keyPrefix, child[_.keyPrefix]);
            if (iSubstring != -1) {
              subtree = child;
              break;
            }
          }
          if (subtree) {
            return find(subtree, keyPrefix.substring(iSubstring + 1));
          }
          return null;
        });
        return find(this.getRoot(), keyPrefix) as HKT<RadixTree>;
      };
      RadixTree.prototype.find = function (this: HKT<'RadixTree'>, key) {
        let subtree = this._find(key);
        if (subtree && subtree[_.children].length == 0) {
          return subtree as HKT<RadixTree>;
        }
        return null;
      };
      RadixTree.prototype.findPrefixMatches = function (this: HKT<'RadixTree'>, keyPrefix, limit = Number.MAX_SAFE_INTEGER) {
        let subtreePrefixMatch = this.find_(keyPrefix);
        if (subtreePrefixMatch) {
          let collectPrefixMatches: (tree: HKT<'RadixTree'>, accPrefixMatch?: Array<T.String>) => Array<T.String>;
          collectPrefixMatches = $.Y(collectPrefixMatches => (tree, accPrefixMatch = new Array.ES6) => {
            if (tree.isLeaf()) {
              if (accPrefixMatch.length < limit) {
                return (accPrefixMatch.push(tree.computeKey()), accPrefixMatch);
              }
              return accPrefixMatch;
            }
            for (let i = 0, n = tree[_.children].length; i ^ n; i++) {
              let child = tree[_.children][i];
              accPrefixMatch = collectPrefixMatches(child, accPrefixMatch);
              if (!(accPrefixMatch.length < limit)) {
                break;
              }
            }
            return accPrefixMatch;
          });
          return collectPrefixMatches(subtreePrefixMatch).Array('_')('array');
        }
        return [];
      };
      RadixTree.prototype.computeKey = function (this: HKT<'RadixTree'>) {
        let key = '';
        let pointer: HKT<'RadixTree'> | null = this;
        while (pointer) {
          key = `${pointer[_.keyPrefix]}${key}`;
          pointer = pointer.parent();
        }
        return key;
      };
      RadixTree.prototype.remove = function (this: HKT<'RadixTree'>, key) {
        let subtree = this.find(key);
        let parent: HKT<'RadixTree'> | null;
        if (subtree && (parent = subtree.parent())) {
          let iSubtree = -1;
          for (let i = 0, n = parent[_.children].length; i ^ n; i++) {
            let child = parent[_.children][i];
            if (child === subtree) {
              iSubtree = i;
              break;
            }
          }
          if (iSubtree != -1) {
            let subtreesRemoved = parent[_.children].splice(iSubtree, 1);
            if (subtreesRemoved.length != 1) {
              return null;
            }
            return subtreesRemoved[0] as HKT<RadixTree>;
          }
        }
        return null;
      };
      RadixTree.prototype.isNull = () => false;
      RadixTree.prototype.toLabel = function (this: HKT<'RadixTree'>) {
        return `'${this[_.keyPrefix]}'`;
      };
      RadixTree.prototype.closestAscendant = function (this: HKT<'RadixTree'>) {
        return this.parent() as HKT<RadixTree> | null;
      };
      RadixTree.prototype.closestDescendants = function (this: HKT<'RadixTree'>) {
        return this[_.children] as HKT<RadixTree>[];
      };
      RadixTree.prototype.toString = function (this: HKT<'RadixTree'>) {
        this.draw({}, (accString, shouldSkipLine) => {
          process.stdout.write(accString);
          if (shouldSkipLine) {
            process.stdout.write('\n');
          }
        });
        return '\n';
      };
      return RadixTree;
    }
  )
);

let RadixTreeMixinPlus = (
  <RadixTree extends NAryTree.Kind>():
  $.Mixin<RadixTree.Template.MixinPlus<RadixTree>, RadixTree.Template.Super<RadixTree>> =>
  $.applyL($.Mixin.identity<RadixTree.Template.Super<RadixTree>>())
  ($.applyR(_ => $.Mixin.compose(NAryTreeMixin<RadixTree, T.String>())(_)))
  ($.applyR(_ => $.Mixin.compose(RadixTreeMixin<RadixTree>())(_)))
  (_ => _)
);

let RadixTree = (function (): RadixTree.Class {
  let RadixTree: RadixTree.Class;
  RadixTree = (
    () => {
      let RadixTree:
        $.Class<HKT<'RadixTree'>, [key: T.String, parent?: RadixTree | null]> &
        HKT.Static<'RadixTree'>;
      RadixTree = (function (): $.Class<HKT<'RadixTree'>, [key: T.String, parent?: RadixTree | null]> {
        return 0 ||
        $.applyL(RadixTreeSuper<'RadixTree'>())
        ($.applyR(_ => RadixTreeMixinPlus<'RadixTree'>()(_)))
        (_ => _);
      })() as typeof RadixTree;
      let cloneRadixTree = () => RadixTreeThunk();
      cloneRadixTree = () => {
        let NextRadixTree = RadixTreeThunk();
        let callMethod = NextRadixTree.prototype.RadixTree;
        $.Class.clone(RadixTree, NextRadixTree);
        NextRadixTree.prototype.RadixTree = callMethod;
        return NextRadixTree;
      };

      RadixTree.static = RadixTree.prototype.RadixTree.static;
      RadixTree.static.static = RadixTree.static;

      RadixTree.static.ES6 = RadixTree as typeof RadixTree['ES6'];
      RadixTree.static.clone = cloneRadixTree as typeof RadixTree['clone'];
      RadixTree.static.hof = {};
      $.initializeProperties(RadixTree.static, RadixTree);
      return RadixTree;
    }
  ) as RadixTree.Constructor as RadixTree.Class;
  let RadixTreeThunk = RadixTree;
  RadixTree.Super = (
    <RadixTree extends NAryTree.Kind>(): 
    $.Class<RadixTree.Template.Super<RadixTree>, [key: T.String, parent?: HKT<RadixTree> | null]> =>
    $.applyL
    (new $.Class<RadixTree.Template.Super<RadixTree>, [key: T.String, parent?: HKT<RadixTree> | null]>(
      function (this, key, parent = rootRadixTree()) {
        this.ctorArgs = () => [key];
        this.parent = () => parent;
      }
    ))
    ($.applyR(RadixTreeSuper => {
      RadixTreeSuper.prototype.ctorArgs = () => {throw new ReferenceError};
      RadixTreeSuper.prototype.parent = () => {throw new ReferenceError};
      return RadixTreeSuper;
    }))
    ($.applyR(_ => NAryTreeMixin<RadixTree, T.String>()(_)))
    (_ => _)
  );
  let RadixTreeSuper = RadixTree.Super;

  RadixTree.root = (function () {
    let rootRadixTree = new (RadixTree())('', null);
    return <RadixTree extends NAryTree.Kind>() => rootRadixTree as HKT<RadixTree>;
  })()
  let rootRadixTree = RadixTree.root;
  
  let Static = RadixTree().static;
  $.initializeProperties(Static, RadixTree, 'ES6', 'clone', 'is', 'hof');
  
  return RadixTree;
})();

interface RadixTree
extends
RadixTree.Template<'RadixTree'> {}

let newNAryTree = (
  <T0>(thisArg: HKT<'RadixTree'>, value: T0):
  NAryTree.HKT<'RadixTree', T0> => 
  new (thisArg.constructor)(value)
);

let newRadixTree = (
  (thisArg: HKT<'RadixTree'>, key: T.String, parent?: HKT<'RadixTree'> | null):
  HKT<'RadixTree'> =>
  new (thisArg.constructor/* || RadixTree()*/)(key, parent)
);

export {
  RadixTree,
  RadixTreeMixin,
  RadixTreeMixinPlus,
  RadixTreeInternalKeys,
}
export default RadixTree;

import HKT = RadixTree.HKT;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'RadixTree': RadixTree;
    }
  }
}

function findSubstringIndex(outer: T.String, inner: T.String): number {
  let ln = inner.length;
  if (outer.length < ln) {
    return -1;
  } else {
    let i = 0;
    for (; i ^ ln; i++) {
      let charInner = inner.charAt(i);
      let charOuter = outer.charAt(i);
      if (charInner !== charOuter) {
        break;
      }
    }
    return i - 1;
  }
}