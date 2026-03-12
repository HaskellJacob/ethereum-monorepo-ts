import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {$Class} from 'lib/class'
import {$Fn} from 'lib/function'
import {$Mixin} from 'lib/mixin'
import {
  $placeholder,
  $applyL,
  $applyR,
  $call,
  $cast,
  $upcast,
  $create,
  $tryCatch,
  $define,
} from 'lib/common'
import {$trampoline, $Trampoline} from 'lib/trampoline'
import {Array} from 'lib/primitive/ArrayProxy'

interface NAryTreeSymbols {
  readonly NAryTree: unique symbol;
  readonly value: unique symbol;
}
const NAryTreeSymbols = {
  NAryTree: Symbol('NAryTree T0'),
  value: Symbol('NAryTree.value'),
} as NAryTreeSymbols;
let _ = NAryTreeSymbols;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree  {
    interface KindToHKT<T0> {
      'NAryTree': NAryTree<T0>;
      'NAryTree T0': NAryTree<T0>;
    }
  }
}
declare namespace NAryTree {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<NAryTree extends NAryTree.Kind, T0> = KindToHKT<T0>[NAryTree];

  interface Template<
    NAryTree extends NAryTree.Kind,
    T0
  > {
    [_.NAryTree]: true;
    [_.value]: T0;
    NAryTree: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
    draw: 
      (conf: {
        depth?: number;
        stringChildLink?: string;
        stringDepthHead?: string;
        stringDepthTail?: string;
      }, 
      onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => 
      void;
    isRoot: () => T.Bool;
    isLeaf: () => T.Bool;
    breadthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
    depthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
    /** abstract */
    isNull: () => T.Bool;
    /** abstract */
    toLabel: () => [label: T.String][0];
    /** abstract */
    closestAscendant: () => [closestAscendant: HKT<NAryTree, T0> | null][0];
    /** abstract */
    closestDescendants: () => [closestDescendants: Array<HKT<NAryTree, T0>>][0];
  }

  namespace Super {
    interface Template<
      NAryTree extends NAryTree.Kind,
      T0
    > {
      value: () => T0;
      newNAryTree: <T0>(value: T0) => HKT<NAryTree, T0>; 
    }
  }

  namespace Sub {
    interface Template<
      NAryTree extends NAryTree.Kind,
      T0
    >
    extends
    NAryTree.Super.Template<NAryTree, T0>,
    NAryTree.Template<NAryTree, T0> {
    }
  }

  interface Static {
    Super: <NAryTree extends NAryTree.Kind, T0>() => $Class<NAryTree.Super.Template<NAryTree, T0>, [value: T0]>;
    reflect: <T0>() => <TConstructor extends $Class<HKT<NAryTree.Kind, T0>, [value: T0]>>(NAryTree: TConstructor) => TConstructor;
    morphType: <NAryTree extends NAryTree.Kind, T0>(NAryTree: $Class<HKT<NAryTree, T0>, [value: T0]>) => <T1>() => $Class<HKT<NAryTree, T1>, [value: T1]>;
  }
}
let NAryTree = (function () {
  let NAryTree = (
    <T0>(): $Class<NAryTree<T0>, [value: T0]> =>
    $applyL(NAryTreeSuper<'NAryTree', T0>())
    ($applyR(_ => NAryTreeMixin<'NAryTree', T0>()(_)))
    (_ => _)
  );
  let NAryTreeSuper = (
    <NAryTree extends NAryTree.Kind, T0>(): $Class<NAryTree.Super.Template<NAryTree, T0>, [value: T0]> =>
    $applyL(new $Class<NAryTree.Super.Template<NAryTree, T0>, [value: T0]>(
      function (this, value) {
        this[_.value] = value;
      }
    ))
    ($applyR(NAryTreeSuper => {
      NAryTreeSuper.prototype.value = function (this) {
        return this[_.value];
      };
      NAryTreeSuper.prototype.newNAryTree = <T0>(value: T0) => (
        new (NAryTree<T0>())(value) as HKT<NAryTree, T0>
      );
      return NAryTreeSuper;
    }))
    (_ => _)
  );
  let reflect: NAryTree.Static['reflect'];
  reflect = () =>NAryTree => {
    NAryTree.prototype.closestDescendants = (
      $applyL(NAryTree.prototype.closestDescendants)
      ((closestDescendants): typeof closestDescendants => function (this) {
        return new $Fn(closestDescendants).apply(this, []).reverse();
      })
    );
    NAryTree.prototype.newNAryTree = <T0>(value: T0) => (
      new (morphType(NAryTree)<T0>())(value)
    );
    return NAryTree;
  }
  let morphType: NAryTree.Static['morphType'];
  morphType = NAryTree => () => (
    $placeholder(NAryTree)
  );
  return TP.Object.assign(NAryTree, $create<NAryTree.Static>({
    Super: NAryTreeSuper,
    reflect,
    morphType,
  }));
})();
interface NAryTree<T0>
extends
NAryTree.Sub.Template<'NAryTree', T0> {
}
let NAryTreeMixin = (
  <NAryTree extends NAryTree.Kind, T0>() =>
  new $Mixin<NAryTree.Template<NAryTree, T0>, NAryTree.Super.Template<NAryTree, T0>>(
    new $Class(function (this) {
      this[_.NAryTree] = true;
    }),
    NAryTree => {
      NAryTree.prototype.NAryTree = function (this, key) {
        return this[_[key]];
      };
      NAryTree.prototype.isRoot = function (this: $NAryTree<T0>) {
        return this.closestAscendant() === null;
      };
      NAryTree.prototype.isLeaf = function (this: $NAryTree<T0>) {
        return this.closestDescendants().length == 0;
      };
      NAryTree.prototype.breadthFirstSearch = function (this: $NAryTree<T0>, callback) {
        let breadthFirstSearch: (tree: $NAryTree<T0>) => [didBreak: T.Bool][0];
        breadthFirstSearch = $define(f => (tree, breadthFirstSearch = f()) => {
          let doBreak = false;
          let trees = new Array([tree]);
          while (trees.length > 0) {
            let n = trees.length;
            for (let i = 0; i ^ n; i++) {
              let tree = trees[i];
              doBreak = callback(tree as HKT<NAryTree, T0>);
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
      NAryTree.prototype.depthFirstSearch = function (this: $NAryTree<T0>, callback) {
        let depthFirstSearch: (tree: $NAryTree<T0>) => [didBreak: T.Bool][0];
        depthFirstSearch = $define(f => (tree, depthFirstSearch = f()) => {
          if (tree.isNull()) {
            return false;
          }
          let doBreak = callback(tree as HKT<NAryTree, T0>);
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
          let depthFirstSearch: (tree: $NAryTree<T0>, cont?: $Trampoline.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
          depthFirstSearch = $trampoline((depthFirstSearch, tree, cont = doBreak => doBreak) => {
            if (tree.isNull()) {
              return cont(false);
            }
            let doBreak = callback(tree as HKT<NAryTree, T0>);
            if (doBreak) {
              return cont(doBreak);
            }
            let makeCont: (cont: $Trampoline.Cont<T.Bool>) => $Trampoline.Cont<T.Bool>;
            makeCont = doBreak => doBreak;
            makeCont = $applyL(makeCont)(makeCont => cont => makeCont(cont));
            let children = tree.closestDescendants();
            for (let i = 0, n = children.length; i ^ n; i++) {
              let child = children[i];
              makeCont = $applyL(makeCont)(makeCont => cont => makeCont(doBreak => {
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
      NAryTree.prototype.draw = function (this: $NAryTree<T0>, conf, onDraw) {
        let {
          depth = 10,
          stringChildLink = '+---',
          stringDepthHead = "|" + " " + " " + " ",
          stringDepthTail = " " + " " + " " + " ",
        } = conf;
      
        let flags = new Array<T.Bool>();
        for (let iDepth = 0; iDepth ^ depth; iDepth++) {
          flags[iDepth] = true;
        }
  
        let draw = (function () {
          return (tree: $NAryTree<T0> | null, accString: T.String = '', shouldSkipLine = true): void => {
            if (tree) {
              accString = `${accString}${tree.toLabel()}`;
            }
            return onDraw(accString, shouldSkipLine);
          };
        })();
  
        let drawNAryTree: (tree: $NAryTree<T0>, flags: Array<T.Bool>, depth?: number, isLast?: boolean) => void;
        drawNAryTree = $define(define => (tree, flags, depth = 0, isLast = false, drawNAryTree = define()) => {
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
          $trampoline<[tree: $NAryTree<T0>, flags: Array<T.Bool>, depth?: number, isLast?: boolean, cont?: $Trampoline.Cont<void>], void>(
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
      
              let makeCont: (cont: $Trampoline.Cont<void>) => $Trampoline.Cont<void> = _ => _;
              let n = tree.closestDescendants().length;
              makeCont = $applyL(makeCont)(makeCont => cont => makeCont(
                tree.closestDescendants().reduceR(cont, (cont, child, i) => (
                  () => drawNAryTree(child, flags, depth + 1, i == n - 1, cont)
                ))
              ));
              makeCont = $applyL(makeCont)(makeCont => cont => makeCont(() => {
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
      NAryTree.prototype.isNull = function (this: $NAryTree<T0>) {
        throw new Error(`NAryTree.prototype.isNull is not implemented.`);
      };
      NAryTree.prototype.toLabel = function (this: $NAryTree<T0>) {
        if (this.isNull()) {
          return 'null';
        }
        throw new Error(`NAryTree.prototype.toLabel is not implemented.`);
      };
      NAryTree.prototype.closestAscendant = function (this: $NAryTree<T0>) {
        throw new Error(`NAryTree.prototype.closestAscendant is not implemented.`);
      };
      NAryTree.prototype.closestDescendants = function (this: $NAryTree<T0>) {
        throw new Error(`NAryTree.prototype.closestDescendants is not implemented.`);
      };
      return NAryTree;
    }
  )
);

import HKT = NAryTree.HKT;
import $NAryTree = NAryTree;
export {NAryTree, NAryTreeMixin, NAryTreeSymbols}