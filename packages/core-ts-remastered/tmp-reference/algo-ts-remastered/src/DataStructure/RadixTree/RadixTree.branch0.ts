import {Class} from '@packages/core/common/Class'
import {define, apply, apply_} from '@packages/core/common'
import {trampoline} from '@packages/core/common/trampoline'
import * as V from '@packages/core/validator'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {NAryTree} from 'lib/DataStructure/NAryTree/NAryTree.branch0'
import {Vector} from 'lib/DataStructure/Vector'

const SymbolRadixTree = Symbol('RadixTree');

declare namespace RadixTree {
  interface Class extends NAryTree.Class {
    [SymbolRadixTree]: undefined;
  }
  interface Template<TRadixTree extends RadixTree.Class> 
  extends 
  RadixTree.Class, Fields.Template<TRadixTree>, Methods.Template<TRadixTree>, 
  NAryTree.Template<TRadixTree> 
  {}

  namespace Fields {
    interface Template<TRadixTree extends RadixTree.Class> {
      keyPrefix: V.String;
      parent: TRadixTree | null;
      children: Vector<TRadixTree>;
    }
  }
  interface Fields extends Fields.Template<RadixTree> {}

  namespace Methods {
    interface Template<TRadixTree extends RadixTree.Class> {
      insert: (this: TRadixTree, key: V.String) => [treeInserted: TRadixTree][0];
      getRoot: (this: TRadixTree) => TRadixTree;
      find_: (this: TRadixTree, keyPrefix: V.String) => [subtree: TRadixTree | null][0];
      _find: (this: TRadixTree, keyPrefix: V.String) => [subtree: TRadixTree | null][0];
      find: (this: TRadixTree, key: V.String) => [leaf: TRadixTree | null][0];
      findPrefixMatches: (this: TRadixTree, keyPrefix: V.String, limit?: V.Int) => [prefixMatches: Vector<V.String>][0];
      computeKey: (this: TRadixTree) => [key: V.String][0];
      remove: (this: TRadixTree, key: V.String) => [treeRemoved: TRadixTree | null][0];
    } 
  }
  interface Methods extends Methods.Template<RadixTree> {}

  interface Config {
    shouldOmitBlankPrefix?: V.Bool;
  }
}
interface RadixTree extends RadixTree.Template<RadixTree>, Fluent.Template<RadixTree> {}
let RadixTree = (function (Fluent) {
  let RadixTree = (conf: RadixTree.Config = {}) => {
    let {
      shouldOmitBlankPrefix = true,
    } = conf;
    let RadixTree = Class.extend_({Fluent, NAryTree})(_ => (
      Class.create(function (this: RadixTree, key: V.String, parent?: RadixTree | null) {
        (new (Fn(_.Fluent))).apply(this, []);
        (new (Fn(NAryTree.constructor(() => new RadixTree('', null))))).apply(this, [parent]);
        this.keyPrefix = key;
      })
    ));
    let RadixTreeRoot = Class.create(function (this: RadixTree) {
      return new RadixTree('', null);
    });
    RadixTree.prototype.insert = function (this, key) {
      let detachFromParent: (tree: RadixTree) => void = (
        tree => {
          if (tree.parent) {
            let iTree = tree.parent.children.findIndex(child => child === tree);
            if (iTree != -1) {
              tree.parent.children.splice(iTree, 1);
            }
          }
        }
      );
      let insert: (tree: RadixTree, key: V.String) => RadixTree;
      insert = define(define => (tree, key, insert = define()) => {
        let child = tree.children.find(child => child.keyPrefix !== '' && findSubstringIndex(child.keyPrefix, key) != -1);
        if (child) {
          if (child.keyPrefix === key) {
            return tree;
          }
          detachFromParent(child);
          let iSubstring = findSubstringIndex(child.keyPrefix, key);
          let root = new RadixTree(key.substring(0, iSubstring + 1), child.parent);
          child.keyPrefix = child.keyPrefix.substring(iSubstring + 1);
          if (shouldOmitBlankPrefix && child.keyPrefix === '' && child.children.length > 0) {
            child.children.forEach(child => {
              child.parent = root;
              root.children.push(child);
            });
          } else {
            child.parent = root;
            root.children.push(child);
          }
  
          return insert(root, key.substring(iSubstring + 1));
        }
        child = tree.children.find(child => child.keyPrefix !== '' && findSubstringIndex(key, child.keyPrefix) != -1);
        if (child) {
          if (child.keyPrefix === key) {
            return tree;
          }
          detachFromParent(child);
          let iSubstring = findSubstringIndex(key, child.keyPrefix);
          let root = new RadixTree(key.substring(0, iSubstring + 1), child.parent);
          child.keyPrefix = child.keyPrefix.substring(iSubstring + 1);
          if (shouldOmitBlankPrefix && child.keyPrefix === '' && child.children.length > 0) {
            child.children.forEach(child => {
              child.parent = root;
              root.children.push(child);
            });
          } else {
            child.parent = root;
            root.children.push(child);
          }
          return insert(root, key.substring(iSubstring + 1));
        }
        return new RadixTree(key, tree);
      });
      insert = trampoline<RadixTree>()((tree, key) => insert => {
        let child = tree.children.find(child => child.keyPrefix !== '' && findSubstringIndex(child.keyPrefix, key) != -1);
        if (child) {
          if (child.keyPrefix === key) {
            return tree;
          }
          detachFromParent(child);
          let iSubstring = findSubstringIndex(child.keyPrefix, key);
          let root = new RadixTree(key.substring(0, iSubstring + 1), child.parent);
          child.keyPrefix = child.keyPrefix.substring(iSubstring + 1);
          if (shouldOmitBlankPrefix && child.keyPrefix === '' && child.children.length > 0) {
            child.children.forEach(child => {
              child.parent = root;
              root.children.push(child);
            });
          } else {
            child.parent = root;
            root.children.push(child);
          }
  
          return insert(root, key.substring(iSubstring + 1));
        }
        child = tree.children.find(child => child.keyPrefix !== '' && findSubstringIndex(key, child.keyPrefix) != -1);
        if (child) {
          if (child.keyPrefix === key) {
            return tree;
          }
          detachFromParent(child);
          let iSubstring = findSubstringIndex(key, child.keyPrefix);
          let root = new RadixTree(key.substring(0, iSubstring + 1), child.parent);
          child.keyPrefix = child.keyPrefix.substring(iSubstring + 1);
          if (shouldOmitBlankPrefix && child.keyPrefix === '' && child.children.length > 0) {
            child.children.forEach(child => {
              child.parent = root;
              root.children.push(child);
            });
          } else {
            child.parent = root;
            root.children.push(child);
          }
          return insert(root, key.substring(iSubstring + 1));
        }
        return new RadixTree(key, tree);
      });
      return insert(this.getRoot(), key);
    };
    RadixTree.prototype.getRoot = function (this) {
      let root = this;
      let pointer = root.parent;
      while (pointer) {
        root = pointer;
        pointer = pointer.parent;
      }
      return root;
    };
    RadixTree.prototype.find_ = function (this, keyPrefix) {
      let find: (tree: RadixTree, keyPrefix: V.String) => RadixTree | null;
      find = define(define => (tree, keyPrefix, find = define()) => {
        if (keyPrefix === '') {
          return tree;
        }
        let iSubstring = 0;
        let subtree: RadixTree | null = null;
        for (let i = 0, n = tree.children.length; i ^ n; i++) {
          let child = tree.children[i];
          iSubstring = findSubstringIndex(keyPrefix, child.keyPrefix);
          if (iSubstring != -1) {
            subtree = child;
            break;
          }
        }
        if (subtree) {
          return find(subtree, keyPrefix.substring(iSubstring + 1));
        }
        let prefixMatch: RadixTree | null = null;
        for (let i = 0, n = tree.children.length; i ^ n; i++) {
          let child = tree.children[i];
          iSubstring = findSubstringIndex(child.keyPrefix, keyPrefix);
          if (iSubstring != -1) {
            prefixMatch = child;
            break;
          }
        }
        return prefixMatch;
      });
      return find(this.getRoot(), keyPrefix);
    };
    RadixTree.prototype._find = function (this, keyPrefix) {
      let find: (tree: RadixTree, keyPrefix: V.String) => RadixTree | null;
      find = define(define => (tree, keyPrefix, find = define()) => {
        if (keyPrefix === '') {
          if (tree.children.length != 0) {
            for (let i = 0, n = tree.children.length; i ^ n; i++) {
              let child = tree.children[i];
              if (child.keyPrefix === '') {
                return child;
              }
            }
          }
          return tree;
        }
        let iSubstring = -1;
        let subtree: RadixTree | null = null;
        for (let i = 0, n = tree.children.length; i ^ n; i++) {
          let child = tree.children[i];
          iSubstring = findSubstringIndex(keyPrefix, child.keyPrefix);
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
      return find(this.getRoot(), keyPrefix);
    };
    RadixTree.prototype.find = function (this, key) {
      let subtree = this._find(key);
      if (subtree && subtree.children.length == 0) {
        return subtree;
      }
      return null;
    };
    RadixTree.prototype.findPrefixMatches = function (this, keyPrefix, limit = Number.MAX_SAFE_INTEGER) {
      let subtreePrefixMatch = this.find_(keyPrefix);
      if (subtreePrefixMatch) {
        let collectPrefixMatches: (tree: RadixTree, accPrefixMatch?: Vector<V.String>) => Vector<V.String>;
        collectPrefixMatches = define(define => (tree, accPrefixMatch = new (Vector<V.String>()), collectPrefixMatches = define()) => {
          if (tree.isLeaf()) {
            if (accPrefixMatch.length < limit) {
              return (accPrefixMatch.push(tree.computeKey()), accPrefixMatch);
            }
            return accPrefixMatch;
          }
          for (let i = 0, n = tree.children.length; i ^ n; i++) {
            let child = tree.children[i];
            accPrefixMatch = collectPrefixMatches(child, accPrefixMatch);
            if (!(accPrefixMatch.length < limit)) {
              break;
            }
          }
          return accPrefixMatch;
        });
        return collectPrefixMatches(subtreePrefixMatch);
      }
      return new (Vector<V.String>());
    };
    RadixTree.prototype.computeKey = function (this) {
      let key = '';
      let pointer: RadixTree | null = this;
      while (pointer) {
        key = `${pointer.keyPrefix}${key}`;
        pointer = pointer.parent;
      }
      return key;
    };
    RadixTree.prototype.remove = function (this, key) {
      let subtree = this.find(key);
      let parent: RadixTree | null;
      if (subtree && (parent = subtree.parent)) {
        let iSubtree = -1;
        for (let i = 0, n = parent.children.length; i ^ n; i++) {
          let child = parent.children[i];
          if (child === subtree) {
            iSubtree = i;
            break;
          }
        }
        if (iSubtree != -1) {
          let subtreesRemoved = parent.children.splice(iSubtree, 1);
          if (subtreesRemoved.length != 1) {
            return null;
          }
          return subtreesRemoved[0];
        }
      }
      return null;
    };
    RadixTree.prototype.toLabel = function (this) {
      return `'${this.keyPrefix}'`;
    };
    return Object.assign(RadixTree, {
      Root: RadixTreeRoot,
    });
  };
  return RadixTree;
})(Fluent());

function findSubstringIndex(outer: V.String, inner: V.String): number {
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

export default RadixTree;
export {RadixTree}