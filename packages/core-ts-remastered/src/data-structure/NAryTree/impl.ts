import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'
import {Array} from 'lib/data-structure/Array/impl'

interface NAryTreeInternalKeys {
  readonly NAryTree: unique symbol;
  readonly value: unique symbol;
}
const NAryTreeInternalKeys = {
  NAryTree: Symbol(),
  value: Symbol(),
} as NAryTreeInternalKeys;
let _ = NAryTreeInternalKeys;

declare namespace NAryTree {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<NAryTree extends NAryTree.Kind, T0> = KindToHKT<T0>[NAryTree];

  interface Template<
    NAryTree extends NAryTree.Kind,
    T0
  > extends
  NAryTree.Template.Super<NAryTree, T0>,
  NAryTree.Template.Mixin<NAryTree, T0> {}

  namespace Template {
    interface Mixin<
      NAryTree extends NAryTree.Kind,
      T0
    > {
      [_.NAryTree]: true;
      [_.value]: T0;
      NAryTree: (
        CallMethod<
          <TKey extends keyof Mixin<NAryTree, T0>>(key: TKey) => Mixin<NAryTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<NAryTree, T0>[(typeof _)[TInternalKey]]
        > & 
        {static: HKT.Static<NAryTree, T0>}
      );
      constructor: $.Class<HKT<NAryTree, T0>, T.Any[]>;
      newNAryTree: (value: T0) => HKT<NAryTree, T0>;
      /** overridden */
      new: (value: T0) => HKT<NAryTree, T0>;
      clone: () => HKT<NAryTree, T0>;
      globalClone: () => HKT<NAryTree, T0>;
      /** abstract */
      localClone: () => [tree: HKT<NAryTree, T0>, connect: (tree: HKT<NAryTree, T0>, subtree: HKT<NAryTree, T0>, index: T.Int) => void];

      isRoot: () => T.Bool;
      isLeaf: () => T.Bool;
      breadthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
      depthFirstSearch: (callback: (tree: HKT<NAryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
      draw: 
        (conf: {
          depth?: number;
          stringChildLink?: string;
          stringDepthHead?: string;
          stringDepthTail?: string;
        }, 
        onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => 
        void;
      drawThunk: 
        (conf: {
          depth?: number;
          stringChildLink?: string;
          stringDepthHead?: string;
          stringDepthTail?: string;
        }, 
        onDraw: (accString: T.String, shouldSkipLine: boolean) => void) => 
        $.Thunk<void>;
      size: () => T.Int;
      globalSize: () => T.Int;
      localSize: () => T.Int;
      toString: () => T.String;
      /** abstract */
      isNull: () => T.Bool;
      /** abstract */
      toLabel: () => [label: T.String][0];
      /** abstract */
      closestAscendant: () => [closestAscendant: HKT<NAryTree, T0> | null][0];
      /** abstract */
      closestDescendants: () => [closestDescendants: HKT<NAryTree, T0>[]][0];
    }
    interface Super<
      NAryTree extends NAryTree.Kind,
      T0
    > {
      ctorArgs: () => [value: T0];
    }
  }

  namespace HKT {
    interface Static<
      NAryTree extends NAryTree.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<NAryTree, T0>;
      ES6: HKT.Static<NAryTree, T0> & {
        new <T0>(value: T0): HKT<NAryTree, T0>;
        <T0>(value: T0): void;
      };
      clone: () => (
        $.Class<HKT<NAryTree, T0>, [value: T0]> &
        HKT.Static<NAryTree, T0>
      );
      is: (target: T.Any) => target is HKT<NAryTree, T.Any>;
      hof: HKT.HigherOrderFunctions<NAryTree.Kind>;
    }
    interface Constructor<
      NAryTree extends NAryTree.Kind
    > extends HKT.Static<NAryTree> {
      <T0>(): 
      $.Class<HKT<NAryTree, T0>, [value: T0]> &
      HKT.Static<NAryTree, T0>;
    }
    interface HigherOrderFunctions<
      NAryTree extends NAryTree.Kind
    > {
      reflect: <T0>() => $.Class.Transformer<$.Class<HKT<NAryTree, T0>, [value: T0]>>;
    }
  }
  
  interface Static extends HKT.Static<'NAryTree'> {}
  interface Constructor extends HKT.Constructor<'NAryTree'> {}
  interface Class extends Constructor {
    Super: <NAryTree extends NAryTree.Kind, T0>() => $.Class<NAryTree.Template.Super<NAryTree, T0>, [value: T0]>;
  }
}

let NAryTreeMixin = (
  <NAryTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<NAryTree.Template.Mixin<NAryTree, T0>, NAryTree.Template.Super<NAryTree, T0>>(
    new $.Class(function (this) {
      this[_.NAryTree] = true;
      this[_.value] = this.ctorArgs()[0];
    }),
    NAryTree => {
      NAryTree.prototype.NAryTree = callMethod(NAryTree, _) as typeof NAryTree['prototype']['NAryTree'];

      let Static = NAryTree.prototype.NAryTree.static;
      Static = NAryTree.prototype.NAryTree.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<NAryTree, T.Any> => 
        target !== undefined && target !== null && target[_.NAryTree] === true
      );

      NAryTree.prototype.new = function(this: HKT<'NAryTree', T0>, value) {
        return newNAryTree(this, value) as HKT<NAryTree, T0>;
      };
      NAryTree.prototype.newNAryTree = function (this: HKT<'NAryTree', T0>, value) {
        return this.new(value) as HKT<NAryTree, T0>;
      };
      NAryTree.prototype.clone = function (this: HKT<'NAryTree', T0>) {
        let clone: (tree: HKT<'NAryTree', T0> | null) => [newTree: typeof tree][0];
        clone = $.Y(clone => (tree) => {
          if (tree) {
            let [newTree, connect] = tree.localClone();
            tree.closestDescendants()
              .forEach((subtree, i) => {
                if (subtree.isNull())
                  return;
                let newSubtree = clone(subtree);
                if (newSubtree)
                  connect(newTree, newSubtree, i);
              });
            return newTree;
          }
          return null;
        });
        return clone(this) as HKT<NAryTree, T0>;
      };
      NAryTree.prototype.globalClone = NAryTree.prototype.clone;
      NAryTree.prototype.localClone = () => {throw new ReferenceError};
      NAryTree.prototype.isRoot = function (this: HKT<'NAryTree', T0>) {
        return this.closestAscendant() === null;
      };
      NAryTree.prototype.isLeaf = function (this: HKT<'NAryTree', T0>) {
        return this.closestDescendants().length == 0;
      };
      NAryTree.prototype.breadthFirstSearch = function (this: HKT<'NAryTree', T0>, callback) {
        let breadthFirstSearch: (tree: HKT<'NAryTree', T0>) => [didBreak: T.Bool][0];
        breadthFirstSearch = $.Y(breadthFirstSearch => (tree) => {
          let doBreak = false;
          let trees = new Array.ES6([tree]);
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
      NAryTree.prototype.depthFirstSearch = function (this: HKT<'NAryTree', T0>, callback) {
        let depthFirstSearch: (tree: HKT<'NAryTree', T0>) => [didBreak: T.Bool][0];
        depthFirstSearch = $.Y(depthFirstSearch => (tree) => {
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
          let depthFirstSearch: (tree: HKT<'NAryTree', T0>, cont?: $.Y.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
          depthFirstSearch = $.Y.trampoline(
            $.Y.Gen_cps((depthFirstSearch, [tree, cont]) => {
              cont || (cont = doBreak => doBreak);
              if (tree.isNull()) {
                return cont(false);
              }
              let doBreak = callback(tree as HKT<NAryTree, T0>);
              if (doBreak) {
                return cont(doBreak);
              }
              let makeCont: (cont: $.Y.Cont<[doBreak: T.Bool][0]>) => $.Y.Cont<[doBreak: T.Bool][0]>;
              makeCont = _ => _;

              makeCont = 
                $.applyL(makeCont)
                (makeCont => (
                  cont => makeCont(cont)
                ));
              
              let children = tree.closestDescendants();
              for (let i = 0, n = children.length; i ^ n; i++) {
                let child = children[i];
                makeCont = 
                  $.applyL(makeCont)
                  (makeCont => (
                    cont => makeCont(doBreak => {
                      if (doBreak) 
                        return cont(doBreak);
                      return depthFirstSearch(child, cont);
                    })
                  ));
              }

              return makeCont(cont)(doBreak);
            })
          );
          return depthFirstSearch(tree);
        };
        return depthFirstSearch(this);
      };
      NAryTree.prototype.draw = function (this: HKT<'NAryTree', T0>, conf, onDraw) {
        let {
          depth = 10,
          stringChildLink = '+---',
          stringDepthHead = "|" + " " + " " + " ",
          stringDepthTail = " " + " " + " " + " ",
        } = conf;
      
        let flags = new Array.ES6<T.Bool>();
        for (let iDepth = 0; iDepth ^ depth; iDepth++) {
          flags[iDepth] = true;
        }
  
        let draw = (function () {
          return (tree: HKT<'NAryTree', T0> | null, accString: T.String = '', shouldSkipLine = true): void => {
            if (tree) {
              accString = `${accString}${tree.toLabel()}`;
            }
            return onDraw(accString, shouldSkipLine);
          };
        })();
  
        let drawNAryTree: (tree: HKT<'NAryTree', T0>, flags: Array<T.Bool>, depth?: number, isLast?: boolean) => void;
        drawNAryTree = $.Y(drawNAryTree => (tree, flags, depth = 0, isLast = false) => {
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
          $.Y.trampoline<(tree: HKT<'NAryTree', T0>, flags: Array<T.Bool>, depth?: number, isLast?: boolean, cont?: $.Y.Cont<void>) => void>(
            $.Y.Gen_cps((drawNAryTree, [tree, flags, depth = 0, isLast = false, cont = $.Y.cont]) => {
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
      
              let makeCont: (cont: $.Y.Cont<void>) => $.Y.Cont<void> = _ => _;
              let closestDescendants = new Array.ES6(tree.closestDescendants());
              let n = closestDescendants.length;
              makeCont = 
                $.applyL(makeCont)
                (makeCont => (
                  cont => makeCont(
                    closestDescendants.reduceR(cont, (cont, child, i) => (
                      () => drawNAryTree(child, flags, depth + 1, i == n - 1, cont)
                    ))
                  )
                ));
              makeCont = 
                $.applyL(makeCont)
                (makeCont => (
                  cont => makeCont(() => {
                    flags[depth] = true;
                    return cont();
                  })
                ));

              return makeCont(cont)();
            })
          )(...args)
        );
  
        return drawNAryTree(this, flags);
      };
      NAryTree.prototype.draw = function (this: HKT<'NAryTree', T0>, conf, onDraw) {
        let {
          depth = 10,
          stringChildLink = '+' + '-' + '-' + '-',
          stringDepthHead = "|" + " " + " " + " ",
          stringDepthTail = " " + " " + " " + " ",
        } = conf;
      
        let flags: T.Bool[] = [];
        for (let iDepth = 0; iDepth ^ depth; iDepth++) {
          flags[iDepth] = true;
        }
  
        let draw = (tree: HKT<'NAryTree', T0> | null, accString: T.String = '', shouldSkipLine = true): void => {
          if (tree) {
            accString = `${accString}${tree.toLabel()}`;
          }
          onDraw(accString, shouldSkipLine);
        };

        let drawNAryTree: (tree: HKT<'NAryTree', T0>, flags: T.Bool[], depth?: number, isLast?: boolean) => void;
        drawNAryTree = $.Y(drawNAryTree => (tree, flags, depth = 0, isLast = false) => {
          for (let iDepth = 1; iDepth < depth; ++iDepth) {
            if (flags[iDepth]) {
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

        drawNAryTree = (function () {
          let drawNAryTree: (tree: HKT<'NAryTree', T0>, flags: T.Bool[], depth?: number, isLast?: boolean, cont?: $.Y.Cont<void>, brk?: T.Bool) => void; 
          drawNAryTree = $.Y.trampoline(
            $.Y.Gen_cps((drawNAryTree, [tree, flags, depth = 0, isLast = false, cont = $.Y.cont, brk = false]) => {
              if (brk)
                return 0 ||
                cont();
              for (let iDepth = 1; iDepth < depth; ++iDepth) {
                if (flags[iDepth]) {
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
          
              let closestDescendants = tree.closestDescendants();
              
              cont = $.applyL(cont)(cont => () => {
                flags[depth] = true;
                return 0 ||
                cont();
              });
              for (let nChild = closestDescendants.length, iChild = nChild - 1; !(iChild < 0); iChild--) {
                let childNode = closestDescendants[iChild];
                let isLast = iChild == nChild - 1;
                cont = $.applyL(cont)(cont => () => (
                  drawNAryTree(childNode, flags, depth + 1, isLast, cont)
                ));
              }

              return 0 ||
              drawNAryTree(tree, flags, depth, isLast, cont, true);
            })
          );
          return drawNAryTree;
        })();

        return drawNAryTree(this, flags);
      };
      NAryTree.prototype.drawThunk = function (this: HKT<'NAryTree', T0>, conf, onDraw) {
        let {
          depth = 10,
          stringChildLink = '+' + '-' + '-' + '-',
          stringDepthHead = "|" + " " + " " + " ",
          stringDepthTail = " " + " " + " " + " ",
        } = conf;
      
        let flags: T.Bool[] = [];
        for (let iDepth = 0; iDepth ^ depth; iDepth++) {
          flags[iDepth] = true;
        }
  
        let draw = (tree: HKT<'NAryTree', T0> | null, accString: T.String = '', shouldSkipLine = true): void => {
          if (tree) {
            accString = `${accString}${tree.toLabel()}`;
          }
          onDraw(accString, shouldSkipLine);
        };

        let drawNAryTree: (tree: HKT<'NAryTree', T0>, flags: T.Bool[], depth?: number, isLast?: boolean, cont?: $.Thunk.Cont<void>, brk?: T.Bool) => $.Thunk<void>; 
        drawNAryTree = $.Thunk.Y(
          drawNAryTree => (tree, flags, depth = 0, isLast = false, cont = _ => _, brk = false) => {
            if (brk)
              return 0 ||
              new $.Thunk.ES6(() => cont());
            for (let iDepth = 1; iDepth < depth; ++iDepth) {
              if (flags[iDepth]) {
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
        
            let closestDescendants = tree.closestDescendants();
            
            cont = $.applyL(cont)(cont => () => {
              flags[depth] = true;
              return 0 ||
              new $.Thunk.ES6(() => cont());
            });
            for (let nChild = closestDescendants.length, iChild = nChild - 1; !(iChild < 0); iChild--) {
              let childNode = closestDescendants[iChild];
              let isLast = iChild == nChild - 1;
              cont = $.applyL(cont)(cont => (
                () => new $.Thunk.ES6(() => drawNAryTree(childNode, flags, depth + 1, isLast, cont))
              ));
            }

            return 0 ||
            new $.Thunk.ES6(() => drawNAryTree(tree, flags, depth, isLast, cont, true));
          }
        );

        return drawNAryTree(this, flags);
      }
      NAryTree.prototype.size = function (this: HKT<'NAryTree', T0>) {
        let size: (tree: HKT<'NAryTree', T0>) => T.Int;
        size = $.Y(size => tree => (
          tree.isNull() ?
          0 :
          new Array.ES6(tree.closestDescendants())
            .reduceL<T.Int>(tree.localSize(), (accSize, tree) => (
              accSize + size(tree)
            ))
        ));
        size = (function () {
          let size: (tree: HKT<'NAryTree', T0>, cont?: $.Y.Cont<T.Int>) => T.Int;
          size = $.Y.trampoline(
            $.Y.Gen_cps((size, [tree, cont = $.Y.cont]) => (
              tree.isNull() ?
              cont(0) :
              $.applyL
              (new Array.ES6(tree.closestDescendants()).reduceL<$.Y.Cont<T.Int>>(cont, (cont, tree) => (
                acc0 => size(tree, acc1 => cont(acc0 + acc1))
              )))
              (cont => cont(tree.localSize()))
            ))
          );
          return size;
        })();
        size = (function () {
          let size: (tree: HKT<'NAryTree', T0>, acc?: T.Int, cont?: $.Y.Cont<T.Int>, brk?: T.Bool) => T.Int;
          size = $.Y.trampoline(
            $.Y.Gen_cps((size, [tree, acc = 0, cont = $.Y.cont, brk = false]) => (
              brk ?
              cont(acc) :
              tree.isNull() ?
              size(tree, acc, cont, true) :
              $.applyL
              (new Array.ES6(tree.closestDescendants()).reduceL<$.Y.Cont<T.Int>>(cont, (cont, tree) => (
                acc => size(tree, acc, cont)
              )))
              (cont => size(tree, acc + tree.localSize(), cont, true))
            ))
          );
          return size;
        })();
        return size(this);
      };
      NAryTree.prototype.globalSize = NAryTree.prototype.size;
      NAryTree.prototype.localSize = () => 1;
      NAryTree.prototype.isNull = function (this: HKT<'NAryTree', T0>) {
        throw new ReferenceError();
      };
      NAryTree.prototype.toLabel = function (this: HKT<'NAryTree', T0>) {
        if (this.isNull()) {
          return 'null';
        }
        throw new ReferenceError();
      };
      NAryTree.prototype.closestAscendant = function (this: HKT<'NAryTree', T0>) {
        throw new ReferenceError();
      };
      NAryTree.prototype.closestDescendants = function (this: HKT<'NAryTree', T0>) {
        throw new ReferenceError();
      };
      NAryTree.prototype.toString = function (this: HKT<'NAryTree', T0>) {
        let string = '';
        this.draw({}, (accString, shouldSkipLine) => {
          string += accString;
          if (shouldSkipLine) {
            string += '\n';
          }
        });
        return string;
      };
      return NAryTree;
    }
  )
);

let NAryTree = (function (): NAryTree.Class {
  let NAryTree: NAryTree.Class;
  NAryTree = (
    <T0>() => {
      let NAryTree:
        $.Class<HKT<'NAryTree', T0>, [value: T0]> &
        HKT.Static<'NAryTree'>;
      NAryTree = (function (): $.Class<HKT<'NAryTree', T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTreeSuper<'NAryTree', T0>())
        ($.applyR(NAryTreeMixin<'NAryTree', T0>()))
        (_ => _);
      })() as typeof NAryTree;
      let cloneNAryTree = () => NAryTreeThunk<T0>();
      cloneNAryTree = () => {
        let NextNAryTree = NAryTreeThunk<T0>();
        let callMethod = NextNAryTree.prototype.NAryTree;
        $.Class.clone(NAryTree, NextNAryTree);
        NextNAryTree.prototype.NAryTree = callMethod;
        return NextNAryTree;
      };

      NAryTree.static = NAryTree.prototype.NAryTree.static;
      NAryTree.static.static = NAryTree.static;

      NAryTree.static.ES6 = NAryTree as typeof NAryTree['ES6'];
      NAryTree.static.clone = cloneNAryTree;
      NAryTree.static.hof = {
        reflect: (
          <T0>() => 
          <TClass extends $.Class<HKT<NAryTree.Kind, T0>>>(NAryTree: TClass):
          TClass =>
          $.Class.override(NAryTree as $.Class<HKT<'NAryTree', T0>>, 'closestDescendants')
          (closestDescendants => function (this: HKT<'NAryTree', T0>) {
            return new $.Function(closestDescendants).apply(this, []).reverse();
          }) as typeof NAryTree
        )
      };
      $.initializeProperties(NAryTree.static, NAryTree);
      return NAryTree;
    }
  ) as NAryTree.Constructor as NAryTree.Class;
  let NAryTreeThunk = NAryTree;
  NAryTree.Super = (
    <NAryTree extends NAryTree.Kind, T0>(): 
    $.Class<NAryTree.Template.Super<NAryTree, T0>, [value: T0]> =>
    $.applyL
    (new $.Class<NAryTree.Template.Super<NAryTree, T0>, [value: T0]>(
      function (this, value) {
        this.ctorArgs = () => [value];
      }
    ))
    ($.applyR(NAryTreeSuper => {
      NAryTreeSuper.prototype.ctorArgs = () => {throw new ReferenceError};
      return NAryTreeSuper;
    }))
    (_ => _)
  );
  let NAryTreeSuper = NAryTree.Super;
  
  let Static = NAryTree().static;
  $.initializeProperties(Static, NAryTree);
  
  return NAryTree;
})();

interface NAryTree<
  T0,
> extends
NAryTree.Template<'NAryTree', T0> {}

let newNAryTree = (
  <T0>(thisArg: HKT<'NAryTree', T.Any>, value: T0): 
  HKT<'NAryTree', T0> => 
  new (thisArg.constructor/* || NAryTree<T0>()*/)(value)
);

export {NAryTree, NAryTreeMixin, NAryTreeInternalKeys}
export default NAryTree;

import HKT = NAryTree.HKT;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree  {
    interface KindToHKT<T0> {
      'NAryTree T0': NAryTree<T0>;
      'NAryTree': NAryTree<T0>;
    }
  }
}