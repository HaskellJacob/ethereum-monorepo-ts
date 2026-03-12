import {Class} from 'lib/Common/Class'
import {define, pick, apply, apply_, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Vector} from 'lib/DataStructure/Vector'
import {Fn} from 'lib/Common/Fn'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolNAryTree = Symbol('NAryTree');

declare namespace NAryTree {
  interface Class {
    [SymbolNAryTree]: undefined;
  }
  interface Template<TNAryTree extends NAryTree.Class> 
  extends 
  NAryTree.Class, Fields.Template<TNAryTree>, Methods.Template<TNAryTree> 
  {}

  namespace Fields {
    interface Template<TNAryTree extends NAryTree.Class> {}
  }
  interface Fields extends Fields.Template<NAryTree> {}

  namespace Methods {
    interface Template<TNAryTree extends NAryTree.Class> {
      draw: (this: TNAryTree, conf: Draw.Config, onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => void;
      isRoot: (this: TNAryTree) => T.Bool;
      isLeaf: (this: TNAryTree) => T.Bool;
      breadthFirstSearch: (this: TNAryTree, callback: (tree: TNAryTree) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
      depthFirstSearch: (this: TNAryTree, callback: (tree: TNAryTree) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
      /** abstract */
      isNull: (this: TNAryTree) => T.Bool;
      /** abstract */
      toLabel: (this: TNAryTree) => [label: T.String][0];
      /** abstract */
      closestAscendant: (this: TNAryTree) => [closestAscendant: TNAryTree | null][0];
      /** abstract */
      closestDescendants: (this: TNAryTree) => [closestDescendants: Vector<TNAryTree>][0];
    }
    
    namespace Draw {
      interface Config {
        depth?: number;
        stringChildLink?: string;
        stringDepthHead?: string;
        stringDepthTail?: string;
      }
    }
  }
  interface Methods extends Methods.Template<NAryTree> {}

  interface Constructor {
    (): Class.Constructor<NAryTree, []>;
    composers: {
      withInvertedReflection: <TNAryTreeConstructor extends Class.Constructor<NAryTree>>(NAryTree: TNAryTreeConstructor) => TNAryTreeConstructor;
    };
  }
}
interface NAryTree extends NAryTree.Template<NAryTree>, Fluent.Template<NAryTree> {}
let methods = listMethods<NAryTree>()(
  'draw',
  'isRoot',
  'isLeaf',
  'isNull',
  'toLabel',
  'breadthFirstSearch',
  'depthFirstSearch',
  'closestAscendant',
  'closestDescendants',
);
let NAryTree = (function (): NAryTree.Constructor {
  let NAryTree = () => (
    (function (Fluent) {
      let NAryTree = Class.extend_({Fluent})(_ => (
        Class.create(function (this: NAryTree) {
          (new (Fn(_.Fluent))).apply(this, []);
        }, prototype => pick(prototype, ...methods))
      ));
      NAryTree.prototype.draw = function (this, conf, onDraw) {
        let {
          depth = 10,
          stringChildLink = '+---',
          stringDepthHead = "|" + " " + " " + " ",
          stringDepthTail = " " + " " + " " + " ",
        } = conf;
      
        let flags = new (Vector<T.Bool>());
        for (let iDepth = 0; iDepth ^ depth; iDepth++) {
          flags[iDepth] = true;
        }
  
        let draw = (function () {
          return (tree: NAryTree | null, accString: T.String = '', shouldSkipLine = true): void => {
            if (tree) {
              accString = `${accString}${tree.toLabel()}`;
            }
            return onDraw(accString, shouldSkipLine);
          };
        })();
  
        let drawNAryTree: (tree: NAryTree, flags: Vector<T.Bool>, depth?: number, isLast?: boolean) => void;
        drawNAryTree = define(define => (tree, flags, depth = 0, isLast = false, drawNAryTree = define()) => {
          for (let i = 1; i < depth; ++i) {
            if (flags[i]) {
              draw(null, stringDepthHead, false);
            } else {
              draw(null, stringDepthTail, false);
            }
          }
      
          if (depth == 0) {
            draw(tree);
          } else {
            if (isLast) {
              flags[depth] = false;
            }
            draw(null, stringChildLink, false);
            draw(tree);
          }
      
          let i = 0;
          let closestDescendants = tree.closestDescendants();
          for (let iChild = 0, n = closestDescendants.length; iChild ^ n; iChild++) {
            let childNode = closestDescendants[iChild];
            drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
          }
          flags[depth] = true;
        });
        drawNAryTree = (...args) => (
          trampoline_<[tree: NAryTree, flags: Vector<T.Bool>, depth?: number, isLast?: boolean, cont?: Trampoline.Cont<void>], void>(
            (drawNAryTree, tree, flags, depth = 0, isLast = false, cont = () => {}) => {
              for (let i = 1; i < depth; ++i) {
                if (flags[i]) {
                  draw(null, stringDepthHead, false);
                } else {
                  draw(null, stringDepthTail, false);
                }
              }
          
              if (depth == 0) {
                draw(tree);
              } else {
                if (isLast) {
                  flags[depth] = false;
                }
                draw(null, stringChildLink, false);
                draw(tree);
              }
      
              let makeCont: (cont: Trampoline.Cont<void>) => Trampoline.Cont<void> = _ => _;
              let n = tree.closestDescendants().length;
              makeCont = apply(makeCont)(makeCont => cont => makeCont(
                tree.closestDescendants().reduceR((cont, child, i) => (
                  () => drawNAryTree(child, flags, depth + 1, i == n - 1, cont)
                ), cont)
              ));
              makeCont = apply(makeCont)(makeCont => cont => makeCont(() => {
                flags[depth] = true;
                return cont();
              }));
              return makeCont(cont)();
            }
          )(...args)
        );
  
        return drawNAryTree(this, flags);
        return (
          (function drawNAryTree(tree, flags, depth = 0, isLast = false) {
            for (let i = 1; i < depth; ++i) {
              if (flags[i]) {
                draw(null, stringDepthHead, false);
              } else {
                draw(null, stringDepthTail, false);
              }
            }
        
            if (depth == 0) {
              draw(tree);
            } else {
              if (isLast) {
                flags[depth] = false;
              }
              draw(null, stringChildLink, false);
              draw(tree);
            }
        
            let i = 0;
            let closestDescendants = tree.closestDescendants();
            for (let iChild = 0, n = closestDescendants.length; iChild ^ n; iChild++) {
              let childNode = closestDescendants[iChild];
              drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
            }
            flags[depth] = true;
          })(this, flags)
        );
      };
      NAryTree.prototype.isRoot = function (this) {
        return this.closestAscendant() === null;
      };
      NAryTree.prototype.isLeaf = function (this) {
        return this.closestDescendants().length == 0;
      };
      NAryTree.prototype.breadthFirstSearch = function (this, callback) {
        let breadthFirstSearch: (tree: NAryTree) => [didBreak: T.Bool][0];
        breadthFirstSearch = define(f => (tree, breadthFirstSearch = f()) => {
          let doBreak = false;
          let trees = new (Vector([tree]));
          while (trees.length > 0) {
            let n = trees.length;
            for (let i = 0; i ^ n; i++) {
              let tree = trees[i];
              doBreak = callback(tree);
              if (doBreak) break;
              tree.closestDescendants().forEach(child => {
                if (!child.isNull()) {
                  trees.push(child);
                }
              });
            }
            if (doBreak) break;
            trees.shiftN(n);
            //trees = trees.slice(n);
          }
          return doBreak;
        });
        return breadthFirstSearch(this);
      };
      NAryTree.prototype.depthFirstSearch = function (this, callback) {
        let depthFirstSearch: (tree: NAryTree) => [didBreak: T.Bool][0];
        depthFirstSearch = define(f => (tree, depthFirstSearch = f()) => {
          if (tree.isNull()) {
            return false;
          }
          let doBreak = callback(tree);
          if (doBreak) {
            return doBreak;
          }
          let children = tree.closestDescendants();
          for (let i = 0, n = children.length; i ^ n; i++) {
            let child = children[i];
            doBreak = depthFirstSearch(child);
            if (doBreak) {
              break;
            }
          }
          return doBreak;
        });
        //return depthFirstSearch(this);
        depthFirstSearch = tree => {
          let depthFirstSearch: (tree: NAryTree, cont?: Trampoline.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
          depthFirstSearch = trampoline_((depthFirstSearch, tree, cont = doBreak => doBreak) => {
            if (tree.isNull()) {
              return cont(false);
            }
            let doBreak = callback(tree);
            if (doBreak) {
              return cont(doBreak);
            }
            let makeCont: (cont: Trampoline.Cont<T.Bool>) => Trampoline.Cont<T.Bool>;
            makeCont = doBreak => doBreak;
            makeCont = apply(makeCont)(makeCont => cont => makeCont(cont));
            let children = tree.closestDescendants();
            for (let i = 0, n = children.length; i ^ n; i++) {
              let child = children[i];
              makeCont = apply(makeCont)(makeCont => cont => makeCont(doBreak => {
                if (doBreak) return cont(doBreak);
                return depthFirstSearch(child, cont);
              }));
            }
            return makeCont(cont)(doBreak);
          });
          return depthFirstSearch(tree);
        };
        return depthFirstSearch(this);
      };
      NAryTree.prototype.isNull = function (this) {
        throw new Error(`NAryTree.prototype.isNull is not implemented.`);
      };
      NAryTree.prototype.toLabel = function (this) {
        if (this.isNull()) {
          return 'null';
        }
        throw new Error(`NAryTree.prototype.toLabel is not implemented.`);
      };
      NAryTree.prototype.closestAscendant = function (this) {
        throw new Error(`NAryTree.prototype.closestAscendant is not implemented.`);
      };
      NAryTree.prototype.closestDescendants = function (this) {
        throw new Error(`NAryTree.prototype.closestDescendants is not implemented.`);
      };
      return NAryTree;
    })(Fluent())
  );
  let withInvertedReflection: <TNAryTreeConstructor extends Class.Constructor<NAryTree>>(NAryTree: TNAryTreeConstructor) => TNAryTreeConstructor;
  withInvertedReflection = NAryTree => {
    NAryTree.prototype.closestDescendants = apply(NAryTree.prototype.closestDescendants)(closestDescendants => (
      function (this) {
        return (new (Fn(closestDescendants))).apply(this, []).reverse();
      }
    ))
    return NAryTree;
  };
  return Object.assign(NAryTree, {
    composers: {
      withInvertedReflection,
    }
  });
})();

export {NAryTree}