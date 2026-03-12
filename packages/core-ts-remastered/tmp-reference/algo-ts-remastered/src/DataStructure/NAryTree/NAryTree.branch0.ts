import {Class} from '@packages/core/common/Class'
import {define, apply, apply_} from '@packages/core/common'
import {trampoline, trampoline_, Trampoline} from '@packages/core/common/trampoline'
import * as V from '@packages/core/validator'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Vector} from 'lib/DataStructure/Vector'
import {Fn} from 'lib/Common/Fn'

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
    interface Template<TNAryTree extends NAryTree.Class> {
      parent: TNAryTree | null;
      children: Vector<TNAryTree>;
    }
  }
  interface Fields extends Fields.Template<NAryTree> {}

  namespace Methods {
    interface Template<TNAryTree extends NAryTree.Class> {
      draw: (this: TNAryTree, conf: Draw.Config, onDraw: (accString: V.String, shouldSkipLine: boolean) => void) => void;
      isLeaf: (this: TNAryTree) => V.Bool;
      /** abstract */
      toLabel: (this: TNAryTree) => V.String;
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
}
interface NAryTree extends NAryTree.Template<NAryTree>, Fluent.Template<NAryTree> {}
let NAryTree = (function (Fluent) {
  let constructor = (makeSentinel: () => NAryTree) => (
    Class.extend_({Fluent})(_ => (
      Class.create(function (this: NAryTree, parent?: NAryTree | null) {
        (new (Fn(_.Fluent))).call(this);
        if (typeof parent === 'undefined') {
          parent = makeSentinel();
        }
        if (parent) {
          parent.children.push(this);
        }
        this.parent = parent;
        this.children = new (Vector<NAryTree>([]));
      })
    ))
  );
  let NAryTree = constructor(() => new NAryTree(null));
  NAryTree.prototype.draw = function (this, conf, onDraw) {
    let {
      depth = 10,
      stringChildLink = '+---',
      stringDepthHead = "|" + " " + " " + " ",
      stringDepthTail = " " + " " + " " + " ",
    } = conf;
  
    let flags = new (Vector<V.Bool>());
    for (let iDepth = 0; iDepth ^ depth; iDepth++) {
      flags[iDepth] = true;
    }

    let draw = (function () {
      return (tree: NAryTree | null, accString: V.String = '', shouldSkipLine = true): void => {
        if (tree) {
          accString = `${accString}${tree.toLabel()}`;
        }
        return onDraw(accString, shouldSkipLine);
      };
    })();

    let drawNAryTree: (tree: NAryTree, flags: Vector<V.Bool>, depth?: number, isLast?: boolean) => void;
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
      for (let iChild = 0, n = tree.children.length; iChild ^ n; iChild++) {
        let childNode = tree.children[iChild];
        drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
      }
      flags[depth] = true;
    });
    drawNAryTree = (...args) => (
      trampoline_<[tree: NAryTree, flags: Vector<V.Bool>, depth?: number, isLast?: boolean, cont?: Trampoline.Cont<void>], void>(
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
          let n = tree.children.length;
          makeCont = apply(makeCont)(makeCont => cont => makeCont(
            tree.children.reduceR((cont, child, i) => (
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
        for (let iChild = 0, n = tree.children.length; iChild ^ n; iChild++) {
          let childNode = tree.children[iChild];
          drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
        }
        flags[depth] = true;
      })(this, flags)
    );
  };
  NAryTree.prototype.isLeaf = function (this) {
    return this.children.length == 0;
  };
  NAryTree.prototype.toLabel = function (this) {
    throw new Error(`NAryTree.prototype.toLabel is not implemented.`);
  };
  return Object.assign(NAryTree, {constructor});
})(Fluent());

export {NAryTree}