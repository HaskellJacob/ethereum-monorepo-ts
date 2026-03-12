import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface NAryTreeSymbols {
  readonly NAryTree: unique symbol;
}
const NAryTreeSymbols = {
  NAryTree: Symbol('NAryTree'),
} as NAryTreeSymbols;
let _ = NAryTreeSymbols;

declare namespace NAryTree {
  interface Class {
    [_.NAryTree]: true;
  }
  interface Template<TNAryTree extends NAryTree.Class = NAryTree.Class> extends NAryTree.Class {
    draw: (this: TNAryTree, conf: Template.Draw.Config, onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => void;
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
  namespace Template {
    namespace Draw {
      interface Config {
        depth?: number;
        stringChildLink?: string;
        stringDepthHead?: string;
        stringDepthTail?: string;
      }
    }
  }
  type Constructor = C.Class<NAryTree> & C.Class<{}, []>;
  interface Static {
    reflect: <TConstructor extends C.Class<NAryTree>>(NAryTree: TConstructor) => TConstructor;
  }
  namespace Base {
    interface Template<TNAryTree extends NAryTree.Class = NAryTree> {
      newNAryTree: () => NAryTree;
    }
  }
  interface Base extends Base.Template {}
}
interface NAryTree 
extends 
NAryTree.Template<NAryTree>, NAryTree.Base.Template<NAryTree>,
Fluent.Template<NAryTree>, Fluent.Base.Template<NAryTree> {
}
let NAryTreeMixin = new C.Mixin<
  C.Class<NAryTree>, 
  C.Class<NAryTree.Base>
>(
  (SuperClass, enhanceThis) => {
    let NAryTree = new C.Class<NAryTree, []>(
      function (this) {
        this[_.NAryTree] = true;
      }
    );
    NAryTree.prototype.draw = function (this, conf, onDraw) {
      let {
        depth = 10,
        stringChildLink = '+---',
        stringDepthHead = "|" + " " + " " + " ",
        stringDepthTail = " " + " " + " " + " ",
      } = conf;
    
      let flags = new Vector<T.Bool>();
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
      drawNAryTree = U.define(define => (tree, flags, depth = 0, isLast = false, drawNAryTree = define()) => {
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
        U.trampoline_<[tree: NAryTree, flags: Vector<T.Bool>, depth?: number, isLast?: boolean, cont?: U.Trampoline.Cont<void>], void>(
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
    
            let makeCont: (cont: U.Trampoline.Cont<void>) => U.Trampoline.Cont<void> = _ => _;
            let n = tree.closestDescendants().length;
            makeCont = U.apply(makeCont)(makeCont => cont => makeCont(
              tree.closestDescendants().reduceR((cont, child, i) => (
                () => drawNAryTree(child, flags, depth + 1, i == n - 1, cont)
              ), cont)
            ));
            makeCont = U.apply(makeCont)(makeCont => cont => makeCont(() => {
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
      breadthFirstSearch = U.define(f => (tree, breadthFirstSearch = f()) => {
        let doBreak = false;
        let trees = new Vector([tree]);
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
      depthFirstSearch = U.define(f => (tree, depthFirstSearch = f()) => {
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
        let depthFirstSearch: (tree: NAryTree, cont?: U.Trampoline.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
        depthFirstSearch = U.trampoline_((depthFirstSearch, tree, cont = doBreak => doBreak) => {
          if (tree.isNull()) {
            return cont(false);
          }
          let doBreak = callback(tree);
          if (doBreak) {
            return cont(doBreak);
          }
          let makeCont: (cont: U.Trampoline.Cont<T.Bool>) => U.Trampoline.Cont<T.Bool>;
          makeCont = doBreak => doBreak;
          makeCont = U.apply(makeCont)(makeCont => cont => makeCont(cont));
          let children = tree.closestDescendants();
          for (let i = 0, n = children.length; i ^ n; i++) {
            let child = children[i];
            makeCont = U.apply(makeCont)(makeCont => cont => makeCont(doBreak => {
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
  }
);
let NAryTree = (function (): NAryTree.Constructor & NAryTree.Static {
  let NAryTree: NAryTree.Constructor;
  let NAryTreeBase = new C.Class<NAryTree.Base & Fluent.Base, []>(
    function (this) {}
  );
  NAryTreeBase.prototype.newNAryTree = () => new NAryTree;
  NAryTreeBase.prototype.newFluent = () => new Fluent;
  NAryTree = (
    C.mix(NAryTreeBase)
    .with(NAryTreeMixin, FluentMixin)
    .Class()
  );
  let reflect: NAryTree.Static['reflect'];
  reflect = NAryTree => (
    NAryTree.mutate(NAryTree => {
      NAryTree.prototype.closestDescendants = U.apply(NAryTree.prototype.closestDescendants)(closestDescendants => (
        function (this) {
          return new C.Fn(closestDescendants).apply(this, []).reverse();
        }
      ));
    })
  );
  return P.Object.assign(NAryTree, {
    reflect,
  });
})();
let NAryTreeAlias = NAryTree;

export {NAryTree, NAryTreeMixin, NAryTreeSymbols}