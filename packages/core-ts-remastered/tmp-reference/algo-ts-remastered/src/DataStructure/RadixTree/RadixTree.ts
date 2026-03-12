import {Class} from 'lib/Common/Class'
import {define, pick, trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import {Vector} from 'lib/DataStructure/Vector'
import {listMethods} from 'lib/DataStructure/Util/Common'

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
      keyPrefix: T.String;
      parent: TRadixTree | null;
      children: Vector<TRadixTree>;
    }
  }
  interface Fields extends Fields.Template<RadixTree> {}

  namespace Methods {
    interface Template<TRadixTree extends RadixTree.Class> {
      insert: (this: TRadixTree, key: T.String) => [treeInserted: TRadixTree][0];
      getRoot: (this: TRadixTree) => TRadixTree;
      find_: (this: TRadixTree, keyPrefix: T.String) => [subtree: TRadixTree | null][0];
      _find: (this: TRadixTree, keyPrefix: T.String) => [subtree: TRadixTree | null][0];
      find: (this: TRadixTree, key: T.String) => [leaf: TRadixTree | null][0];
      findPrefixMatches: (this: TRadixTree, keyPrefix: T.String, limit?: T.Int) => [prefixMatches: Vector<T.String>][0];
      computeKey: (this: TRadixTree) => [key: T.String][0];
      remove: (this: TRadixTree, key: T.String) => [treeRemoved: TRadixTree | null][0];
    } 
  }
  interface Methods extends Methods.Template<RadixTree> {}

  interface Constructor {
    (conf?: Constructor.Config): Class.Constructor<RadixTree, [key: T.String, parent?: RadixTree | null]> & {
      Root: Class.Constructor<RadixTree, []>;
    };
  }
  namespace Constructor {
    interface Config {
      shouldOmitBlankPrefix?: T.Bool;
    }
  }
}
interface RadixTree extends RadixTree.Template<RadixTree>, Fluent.Template<RadixTree> {}
let methods = listMethods<RadixTree>()(
  'insert',
  'getRoot',
  'find_',
  '_find',
  'find',
  'findPrefixMatches',
  'computeKey',
  'remove',
  'toLabel',
  'closestAscendant',
  'closestDescendants'
);
let RadixTree = (function (): RadixTree.Constructor {
  let RadixTree = (conf: RadixTree.Constructor.Config = {}) => {
    let {
      shouldOmitBlankPrefix = true,
    } = conf;
    return (function (NAryTree) {
      let RadixTree = Class.extend_({NAryTree})(_ => (
        Class.create(function (this: RadixTree, key: T.String, parent?: RadixTree | null) {
          (new (Fn(_.NAryTree))).apply(this, []);
          this.keyPrefix = key;
          if (typeof parent === 'undefined') {
            parent = new RadixTreeRoot;
          }
          if (parent) {
            parent.children.push(this);
          }
          this.parent = parent;
          this.children = new (Vector<RadixTree>([]));
        }, prototype => pick(prototype, ...methods))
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
        let insert: (tree: RadixTree, key: T.String) => RadixTree;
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
        let find: (tree: RadixTree, keyPrefix: T.String) => RadixTree | null;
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
        let find: (tree: RadixTree, keyPrefix: T.String) => RadixTree | null;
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
          let collectPrefixMatches: (tree: RadixTree, accPrefixMatch?: Vector<T.String>) => Vector<T.String>;
          collectPrefixMatches = define(define => (tree, accPrefixMatch = new (Vector<T.String>()), collectPrefixMatches = define()) => {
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
        return new (Vector<T.String>());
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
      RadixTree.prototype.closestAscendant = function (this) {
        return this.parent;
      };
      RadixTree.prototype.closestDescendants = function (this) {
        return this.children;
      };
      return Object.assign(RadixTree, {
        Root: RadixTreeRoot,
      });
    })(NAryTree());
  };
  return RadixTree;
})();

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

export default RadixTree;
export {RadixTree}