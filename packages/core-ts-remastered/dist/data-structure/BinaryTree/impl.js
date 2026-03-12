"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinaryTreeInternalKeys = exports.BinaryTreeMixinPlus = exports.BinaryTreeMixin = exports.BinaryTree = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinaryTreeInternalKeys = {
    BinaryTree: Symbol(),
    parent: Symbol(),
    left: Symbol(),
    right: Symbol(),
    value: Symbol(),
    transplant: Symbol(),
    swapValue: Symbol(),
};
exports.BinaryTreeInternalKeys = BinaryTreeInternalKeys;
var _ = BinaryTreeInternalKeys;
var BinaryTreeMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinaryTree] = true;
        this[_.parent] = this[_.left] = this[_.right] = null;
        this[_.value] = this.ctorArgs()[0];
    }), function (BinaryTree) {
        BinaryTree.prototype.BinaryTree = (0, common_1.callMethod)(BinaryTree, _);
        var Static = BinaryTree.prototype.BinaryTree.static;
        Static = BinaryTree.prototype.BinaryTree.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinaryTree] === true;
        });
        Static.null = function () { return nullBinaryTree(); };
        BinaryTree.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        BinaryTree.prototype.newNAryTree = function (value) {
            return this.NAryTree()('newNAryTree')(value);
        };
        BinaryTree.prototype.clone = function () {
            var clone;
            clone = $.Y(function (clone) { return function (tree) {
                if (tree) {
                    var newTree_1 = tree.newNAryTree(tree[_.value]);
                    newTree_1.setLeft(clone(tree[_.left]));
                    newTree_1.setRight(clone(tree[_.right]));
                    return newTree_1;
                }
                return null;
            }; });
            clone = function (tree) {
                var clone;
                clone = $.Y.trampoline($.Y.Gen_cps(function (clone, _a) {
                    var tree = _a[0], _b = _a[1], cont = _b === void 0 ? (function (_) { return _; }) : _b;
                    if (tree) {
                        var newTree_2 = tree.newNAryTree(tree[_.value]);
                        return (clone(tree[_.left], function (left) { return (clone(tree[_.right], function (right) { return (newTree_2.setLeft(left),
                            newTree_2.setRight(right),
                            cont(newTree_2)); })); }));
                    }
                    return cont(null);
                }));
                return clone(tree);
            };
            var newTree = clone(this);
            return newTree;
        };
        BinaryTree.prototype.localClone = function () {
            var tree = this.newNAryTree(this[_.value]);
            var connect;
            connect = function (tree, subtree, index) {
                if (index == 0)
                    tree.setLeft(subtree);
                else if (index == 1)
                    tree.setRight(subtree);
            };
            return [tree, connect];
        };
        BinaryTree.prototype.isNull = function () {
            return this === Static.null();
        };
        BinaryTree.prototype.isRoot = function () {
            return !this[_.parent];
        };
        BinaryTree.prototype.isLeaf = function () {
            return !this[_.left] && !this[_.right];
        };
        BinaryTree.prototype.toLabel = function () {
            if (this.isNull()) {
                return 'null';
            }
            return "'".concat(this[_.value], "'");
        };
        BinaryTree.prototype.closestAscendant = function () {
            return this[_.parent];
        };
        BinaryTree.prototype.closestDescendants = function () {
            var children = [];
            if (!this.isNull()) {
                children.push(this[_.left] || Static.null());
                children.push(this[_.right] || Static.null());
            }
            return children;
        };
        BinaryTree.prototype[_.swapValue] = function (other) {
            var _a = this, _b = _.value, value = _a[_b];
            this[_.value] = other[_.value];
            other[_.value] = value;
        };
        BinaryTree.prototype.setValue = function (value) {
            this[_.value] = value;
        };
        BinaryTree.prototype.setLeft = function (left) {
            this[_.left] = left;
            if (left) {
                var _a = left, _b = _.parent, parent = _a[_b];
                if (parent) {
                    if (parent[_.left] === left)
                        parent.BinaryTree()('setLeft')(null);
                    else if (parent[_.right] === left)
                        parent.BinaryTree()('setRight')(null);
                }
                left[_.parent] = this;
            }
        };
        BinaryTree.prototype.setRight = function (right) {
            this[_.right] = right;
            if (right) {
                var _a = right, _b = _.parent, parent = _a[_b];
                if (parent) {
                    if (parent[_.left] === right)
                        parent.BinaryTree()('setLeft')(null);
                    else if (parent[_.right] === right)
                        parent.BinaryTree()('setRight')(null);
                }
                right[_.parent] = this;
            }
        };
        BinaryTree.prototype[_.transplant] = function (replacer) {
            var _this = this;
            var parent = this[_.parent];
            if (parent) {
                return 0 ||
                    $.applyL({
                        parent: parent,
                        replacer: replacer,
                    })(function (_a) {
                        var parent = _a.parent, replacer = _a.replacer;
                        /* redundant because setLeft and setRight does the detachment of replacer from its parent
                        if (replacer) {
                          let {[_.parent]: replacerParent} = replacer;
                          if (replacerParent) {
                            if (replacerParent[_.left] === replacer)
                              replacerParent.BinaryTree()('setLeft')(null);
                            else if (replacerParent[_.right] === replacer)
                              replacerParent.BinaryTree()('setRight')(null);
                          }
                        }
                        */
                        if (parent[_.left] === _this) {
                            parent.BinaryTree()('setLeft')(replacer);
                        }
                        else if (parent[_.right] === _this) {
                            parent.BinaryTree()('setRight')(replacer);
                        }
                        _this[_.parent] = null;
                        return replacer;
                    });
            }
            else if (replacer) {
                return 0 ||
                    /*
                    $.applyL(replacer as HKT<'BinaryTree', T0>)
                    (replacer => {
                      let {[_.parent]: replacerParent} = replacer;
                      let {[_.value]: value, [_.left]: left, [_.right]: right} = this;
          
                      this[_.value] = replacer[_.value];
                      this.BinaryTree()('setLeft')(replacer[_.left]);
                      this.BinaryTree()('setRight')(replacer[_.right]);
                      if (replacerParent) {
                        if (replacerParent[_.left] === replacer) {
                          replacerParent.BinaryTree()('setLeft')(null);
                        } else if (replacerParent[_.right] === replacer) {
                          replacerParent.BinaryTree()('setRight')(null);
                        }
                      }
          
                      replacer[_.value] = value;
                      replacer[_.parent] = null;
                      replacer.BinaryTree()('setLeft')(left);
                      replacer.BinaryTree()('setRight')(right);
          
                      return this;
                    }) as HKT<BinaryTree, T0>;
                    */
                    $.applyL(replacer)(function (replacer) {
                        var _a = replacer, _b = _.parent, replacerParent = _a[_b];
                        var _c = _this, _d = _.left, left = _c[_d], _e = _.right, right = _c[_e];
                        _this[_.swapValue](replacer);
                        _this.BinaryTree()('setLeft')(replacer[_.left]);
                        _this.BinaryTree()('setRight')(replacer[_.right]);
                        if (replacerParent) {
                            if (replacerParent[_.left] === replacer) {
                                replacerParent.BinaryTree()('setLeft')(null);
                            }
                            else if (replacerParent[_.right] === replacer) {
                                replacerParent.BinaryTree()('setRight')(null);
                            }
                        }
                        replacer[_.parent] = null;
                        replacer.BinaryTree()('setLeft')(left);
                        replacer.BinaryTree()('setRight')(right);
                        return _this;
                    });
            }
            throw new Error("BinaryTree.prototype.transplant is not possible for replacer=null and this.parent=null.");
        };
        BinaryTree.prototype.transplant = function (replacer) {
            return this[_.transplant](replacer);
        };
        BinaryTree.prototype.inorderTraverse = function (callback) {
            var inorderTraverse;
            inorderTraverse = $.Y(function (inorderTraverse) { return function (tree) {
                if (tree[_.left])
                    inorderTraverse(tree[_.left]);
                callback(tree);
                if (tree[_.right])
                    inorderTraverse(tree[_.right]);
            }; });
            inorderTraverse = function (tree) {
                var inorderTraverse;
                inorderTraverse = $.Y.trampoline($.Y.Gen_cps(function (inorderTraverse, _a) {
                    var tree = _a[0], _b = _a[1], cont = _b === void 0 ? (function () { }) : _b;
                    if (tree) {
                        return 0 ||
                            inorderTraverse(tree[_.left], function () { return (callback(tree),
                                inorderTraverse(tree[_.right], cont)); });
                    }
                    return 0 ||
                        cont();
                }));
                return inorderTraverse(tree);
            };
            inorderTraverse(this);
        };
        BinaryTree.prototype.postorderTraverse = function (callback) {
            var postorderTraverse;
            postorderTraverse = $.Y(function (postorderTraverse) { return function (tree) {
                if (tree[_.left])
                    postorderTraverse(tree[_.left]);
                if (tree[_.right])
                    postorderTraverse(tree[_.right]);
                callback(tree);
            }; });
            postorderTraverse = function (tree) {
                var postorderTraverse;
                postorderTraverse = $.Y.trampoline($.Y.Gen_cps(function (postorderTraverse, _a) {
                    var tree = _a[0], _b = _a[1], cont = _b === void 0 ? (function () { }) : _b;
                    if (tree) {
                        return 0 ||
                            postorderTraverse(tree[_.left], function () { return (postorderTraverse(tree[_.right], function () { return (callback(tree),
                                cont()); })); });
                    }
                    return 0 ||
                        cont();
                }));
                return postorderTraverse(tree);
            };
            return postorderTraverse(this);
        };
        BinaryTree.prototype.preorderTraverse = function (callback) {
            var preorderTraverse;
            preorderTraverse = $.Y(function (preorderTraverse) { return function (tree) {
                if (tree) {
                    callback(tree);
                    preorderTraverse(tree[_.left]);
                    preorderTraverse(tree[_.right]);
                }
            }; });
            return preorderTraverse(this);
        };
        BinaryTree.prototype.inorderTraverse_ = function (callback) {
            var inorderTraverse;
            inorderTraverse = $.Y(function (inorderTraverse) { return function (tree) {
                if (tree[_.left] && inorderTraverse(tree[_.left])) {
                    return true;
                }
                ;
                if (callback(tree)) {
                    return true;
                }
                ;
                if (tree[_.right] && inorderTraverse(tree[_.right])) {
                    return true;
                }
                return false;
            }; });
            inorderTraverse = function (tree) {
                var inorderTraverse;
                inorderTraverse = $.Y.trampoline($.Y.Gen_cps(function (inorderTraverse, _a) {
                    var tree = _a[0], _b = _a[1], cont = _b === void 0 ? (function (_) { return _; }) : _b;
                    if (tree) {
                        return 0 ||
                            inorderTraverse(tree[_.left], function (doBreak) {
                                if (doBreak) {
                                    return 0 ||
                                        cont(doBreak);
                                }
                                doBreak = callback(tree);
                                if (doBreak) {
                                    return 0 ||
                                        cont(doBreak);
                                }
                                return 0 ||
                                    inorderTraverse(tree[_.right], cont);
                            });
                    }
                    return 0 ||
                        cont(false);
                }));
                return inorderTraverse(tree);
            };
            return inorderTraverse(this);
        };
        BinaryTree.prototype.computeHeight = function (callback) {
            var height = (function (tree) {
                if (tree) {
                    var height_1 = tree['_height_BinaryTree_'];
                    return typeof height_1 === 'number' ? height_1 : -1;
                }
                return -1;
            });
            var setHeight = (function (tree) {
                tree['_height_BinaryTree_'] = max(height(tree[_.left]), height(tree[_.right])) + 1;
            });
            this.postorderTraverse(function (tree) {
                setHeight(tree);
                callback(tree, height(tree));
            });
        };
        BinaryTree.prototype.inorderMin = function () {
            var min;
            min = $.Y(function (min) { return function (tree) { return (tree[_.left] ? min(tree[_.left]) : tree); }; });
            min = $.Y.trampoline($.Y.Gen_tailrec(function (min, _a) {
                var tree = _a[0];
                return (tree[_.left] ? min(tree[_.left]) : tree);
            }));
            return min(this);
        };
        BinaryTree.prototype.inorderMax = function () {
            var max;
            max = $.Y(function (max) { return function (tree) { return (tree[_.right] ? max(tree[_.right]) : tree); }; });
            max = $.Y.trampoline($.Y.Gen_tailrec(function (max, _a) {
                var tree = _a[0];
                return (tree[_.right] ? max(tree[_.right]) : tree);
            }));
            return max(this);
        };
        BinaryTree.prototype.inorderSuccessor = function () {
            var successor;
            successor = $.Y(function (successor) { return function (tree, shouldSearchRight) {
                if (shouldSearchRight === void 0) { shouldSearchRight = true; }
                if (shouldSearchRight && tree[_.right]) {
                    return tree[_.right].inorderMin();
                }
                else if (!tree[_.parent]) {
                    return null;
                }
                else if (tree[_.parent][_.left] === tree) {
                    return tree[_.parent];
                }
                else {
                    return successor(tree[_.parent], false);
                }
            }; });
            successor = $.Y.trampoline($.Y.Gen_tailrec(function (successor, _a) {
                var tree = _a[0], _b = _a[1], shouldSearchRight = _b === void 0 ? true : _b;
                if (shouldSearchRight && tree[_.right]) {
                    return tree[_.right].inorderMin();
                }
                else if (!tree[_.parent]) {
                    return null;
                }
                else if (tree[_.parent][_.left] === tree) {
                    return tree[_.parent];
                }
                else {
                    return successor(tree[_.parent], false);
                }
            }));
            return successor(this);
        };
        BinaryTree.prototype.inorderPredecessor = function () {
            var predecessor;
            predecessor = $.Y(function (predecessor) { return function (tree, shouldSearchLeft) {
                if (shouldSearchLeft === void 0) { shouldSearchLeft = true; }
                if (shouldSearchLeft && tree[_.left]) {
                    return tree[_.left].inorderMax();
                }
                else if (!tree[_.parent]) {
                    return null;
                }
                else if (tree[_.parent][_.right] === tree) {
                    return tree[_.parent];
                }
                else {
                    return predecessor(tree[_.parent], false);
                }
            }; });
            predecessor = $.Y.trampoline($.Y.Gen_tailrec(function (predecessor, _a) {
                var tree = _a[0], _b = _a[1], shouldSearchLeft = _b === void 0 ? true : _b;
                if (shouldSearchLeft && tree[_.left]) {
                    return tree[_.left].inorderMax();
                }
                else if (!tree[_.parent]) {
                    return null;
                }
                else if (tree[_.parent][_.right] === tree) {
                    return tree[_.parent];
                }
                else {
                    return predecessor(tree[_.parent], false);
                }
            }));
            return predecessor(this);
        };
        BinaryTree.prototype.preorderMin = function () {
            return this;
        };
        BinaryTree.prototype.preorderMax = function () {
            return this.deepestRightmost();
        };
        BinaryTree.prototype.preorderSuccessor = function () {
            var preorderSuccessor;
            preorderSuccessor = function (tree) {
                if (tree) {
                    if (tree[_.left]) {
                        tree = tree[_.left];
                    }
                    else {
                        tree = tree.closestAscendantRightSibling();
                    }
                }
                return tree;
            };
            return preorderSuccessor(this);
        };
        BinaryTree.prototype.preorderPredecessor = function () {
            var tree = this;
            if (!tree[_.parent] || tree === tree[_.parent][_.left] || !tree[_.parent][_.left]) {
                tree = tree[_.parent];
            }
            else {
                tree = tree[_.parent][_.left];
                tree = tree.deepestRightmost();
            }
            return tree;
        };
        BinaryTree.prototype.postorderMin = function () {
            return this.deepestLeftmost();
        };
        BinaryTree.prototype.postorderMax = function () {
            return this;
        };
        BinaryTree.prototype.postorderSuccessor = function () {
            var tree = this;
            var parent = null;
            var right = null;
            if (!(parent = tree[_.parent]) || tree === (right = parent[_.right]) || !right) {
                tree = parent;
            }
            else {
                tree = right;
                tree = tree.deepestLeftmost();
            }
            return tree;
        };
        BinaryTree.prototype.postorderPredecessor = function () {
            var postorderPredecessor;
            postorderPredecessor = function (tree) {
                if (tree) {
                    if (tree[_.right]) {
                        tree = tree[_.right];
                    }
                    else if (tree[_.left]) {
                        tree = tree[_.left];
                    }
                    else {
                        tree = tree.closestAscendantLeftSibling();
                    }
                }
                return tree;
            };
            return postorderPredecessor(this);
        };
        BinaryTree.prototype.deepestLeftmost = function () {
            var deepestLeftmost;
            deepestLeftmost = function (tree) {
                while (!tree[_.left] && tree[_.right]) {
                    tree = tree[_.right];
                }
                while (tree[_.left]) {
                    while (tree[_.left]) {
                        tree = tree[_.left];
                    }
                    if (tree[_.right]) {
                        tree = tree[_.right];
                    }
                }
                return tree;
            };
            return deepestLeftmost(this);
        };
        /** experimental */
        BinaryTree.prototype.deepestLeftmost = function () {
            var deepestLeftmost;
            deepestLeftmost = function (tree) {
                var left = null;
                var right = null;
                /* redundant
                while (!tree[_.left] && (right = tree[_.right])) {
                  tree = right;
                }
                */
                while (tree[_.left] || tree[_.right]) {
                    while (left = tree[_.left]) {
                        tree = left;
                    }
                    if (right = tree[_.right]) {
                        tree = right;
                    }
                }
                return tree;
            };
            return deepestLeftmost(this);
        };
        BinaryTree.prototype.deepestRightmost = function () {
            var deepestRightmost;
            deepestRightmost = function (tree) {
                while (!tree[_.right] && tree[_.left]) {
                    tree = tree[_.left];
                }
                while (tree[_.right]) {
                    while (tree[_.right]) {
                        tree = tree[_.right];
                    }
                    if (tree[_.left]) {
                        tree = tree[_.left];
                    }
                }
                return tree;
            };
            return deepestRightmost(this);
        };
        /** experimental */
        BinaryTree.prototype.deepestRightmost = function () {
            var deepestRightmost;
            deepestRightmost = function (tree) {
                var left = null;
                var right = null;
                /* redundant
                while (!tree[_.right] && (left = tree[_.left])) {
                  tree = left;
                }
                */
                while (tree[_.left] || tree[_.right]) {
                    while (right = tree[_.right]) {
                        tree = right;
                    }
                    if (left = tree[_.left]) {
                        tree = left;
                    }
                }
                return tree;
            };
            return deepestRightmost(this);
        };
        BinaryTree.prototype.closestAscendantRightSibling = function () {
            var closestAscendantRightSibling;
            closestAscendantRightSibling = function (tree) {
                if (tree) {
                    var prevTree = tree;
                    while (tree && (!tree[_.right] || tree[_.right] === prevTree)) {
                        prevTree = tree;
                        tree = tree[_.parent];
                    }
                    if (tree) {
                        tree = tree[_.right];
                    }
                }
                return tree;
            };
            return closestAscendantRightSibling(this);
        };
        BinaryTree.prototype.closestAscendantLeftSibling = function () {
            var closestAscendantLeftSibling;
            closestAscendantLeftSibling = function (tree) {
                if (tree) {
                    var prevTree = tree;
                    while (tree && (!tree[_.left] || tree[_.left] === prevTree)) {
                        prevTree = tree;
                        tree = tree[_.parent];
                    }
                    if (tree) {
                        tree = tree[_.left];
                    }
                }
                return tree;
            };
            return closestAscendantLeftSibling(this);
        };
        BinaryTree.prototype.sizeIterator = function () {
            var size;
            size = $.Iterator.Y(function (size) { return function (tree, acc, cont, brk) {
                if (acc === void 0) { acc = [0, tree, 0]; }
                if (cont === void 0) { cont = function (_) { return _; }; }
                if (brk === void 0) { brk = false; }
                if (brk)
                    return 0 ||
                        new $.Iterator.ES6(function () { return cont(acc); }, acc).skip();
                if (tree) {
                    var depth_1 = acc[2];
                    cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = [acc[0], acc[1], depth_1 + 1],
                        new $.Iterator.ES6(function () { return size(tree.BinaryTree('_')('right'), acc, cont); }, acc).skip()); }; });
                    cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = [acc[0], acc[1], depth_1 + 1],
                        new $.Iterator.ES6(function () { return size(tree.BinaryTree('_')('left'), acc, cont); }, acc).skip()); }; });
                    cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = [acc[0] + tree.localSize(), tree, depth_1],
                        new $.Iterator.ES6(function () { return size(tree, acc, cont, true); }, acc)); }; });
                }
                return 0 ||
                    new $.Iterator.ES6(function () { return size(tree, acc, cont, true); }, acc).skip();
            }; });
            return size(this);
        };
        BinaryTree.prototype.inorderIterator = function () {
            var inorderTraverse;
            inorderTraverse = $.Iterator.Y(function (inorderTraverse) { return function (tree, acc, cont, brk) {
                if (acc === void 0) { acc = tree; }
                if (cont === void 0) { cont = function (_) { return _; }; }
                if (brk === void 0) { brk = false; }
                if (brk)
                    return 0 ||
                        new $.Iterator.ES6(function () { return cont(acc); }, acc).skip();
                if (tree) {
                    var nextTree_1 = tree.inorderSuccessor();
                    return 0 ||
                        new $.Iterator.ES6(function () { return inorderTraverse(nextTree_1, nextTree_1 || acc, cont, !nextTree_1); }, tree);
                }
                return 0 ||
                    new $.Iterator.ES6(function () { return inorderTraverse(tree, acc, cont, true); }, acc).skip();
            }; });
            //return inorderTraverse(this.inorderMin()) as $.Iterator<HKT<BinaryTree, T0>>;
            inorderTraverse = $.Iterator.Y(function (inorderTraverse) { return function (tree, acc, cont, brk) {
                if (acc === void 0) { acc = tree; }
                if (cont === void 0) { cont = function (_) { return _; }; }
                if (brk === void 0) { brk = false; }
                if (brk)
                    return 0 ||
                        new $.Iterator.ES6(function () { return cont(acc); }, acc).skip();
                if (tree) {
                    cont = $.applyL(cont)(function (cont) { return function (acc) { return (new $.Iterator.ES6(function () { return inorderTraverse(tree.BinaryTree('_')('right'), acc, cont); }, acc).skip()); }; });
                    cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = tree,
                        new $.Iterator.ES6(function () { return inorderTraverse(tree, acc, cont, true); }, acc)); }; });
                    cont = $.applyL(cont)(function (cont) { return function (acc) { return (new $.Iterator.ES6(function () { return inorderTraverse(tree.BinaryTree('_')('left'), acc, cont); }, acc).skip()); }; });
                    return 0 ||
                        new $.Iterator.ES6(function () { return inorderTraverse(tree, acc, cont, true); }, acc).skip();
                }
                return 0 ||
                    new $.Iterator.ES6(function () { return inorderTraverse(tree, acc, cont, true); }, acc).skip();
            }; });
            return inorderTraverse(this);
        };
        BinaryTree.prototype.iterator = BinaryTree.prototype.inorderIterator;
        return BinaryTree;
    });
});
exports.BinaryTreeMixin = BinaryTreeMixin;
var BinaryTreeMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_1.NAryTreeMixin)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinaryTreeMixin())(_); }))(function (_) { return _; });
});
exports.BinaryTreeMixinPlus = BinaryTreeMixinPlus;
var BinaryTree = (function () {
    var BinaryTree;
    BinaryTree = (function () {
        var BinaryTree;
        BinaryTree = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return BinaryTreeMixinPlus()(_); }))(function (_) { return _; });
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return (0, impl_1.NAryTreeMixin)()(_); }))($.applyR(function (_) { return BinaryTreeMixin()(_); }))(function (_) { return _; });
        })();
        var cloneBinaryTree = function () { return BinaryTreeThunk(); };
        cloneBinaryTree = function () {
            var NextBinaryTree = BinaryTreeThunk();
            var callMethod = NextBinaryTree.prototype.BinaryTree;
            $.Class.clone(BinaryTree, NextBinaryTree);
            NextBinaryTree.prototype.BinaryTree = callMethod;
            return NextBinaryTree;
        };
        BinaryTree.static = BinaryTree.prototype.BinaryTree.static;
        BinaryTree.static.static = BinaryTree.static;
        BinaryTree.static.ES6 = BinaryTree;
        BinaryTree.static.clone = cloneBinaryTree;
        BinaryTree.static.hof = {};
        var nullBinaryTree = (function () {
            var nullBinaryTree = new BinaryTree($.placeholder());
            return function () { return nullBinaryTree; };
        })();
        BinaryTree.static.null = nullBinaryTree;
        $.initializeProperties(BinaryTree.static, BinaryTree);
        return BinaryTree;
    });
    var BinaryTreeThunk = BinaryTree;
    /*
    BinaryTree.Super = (
      <BinaryTree extends NAryTree.Kind, T0>():
      $.Class<BinaryTree.Template.Super<BinaryTree, T0>, [value: T0]> =>
      $.applyL
      (new $.Class<BinaryTree.Template.Super<BinaryTree, T0>, [value: T0]>(
        function (this, value) {
          this.ctorArgs = () => [value];
        }
      ))
      ($.applyR(Super => {
        Super.prototype.ctorArgs = () => {throw new ReferenceError};
        return Super;
      }))
      (_ => _)
    );
    let BinaryTreeSuper = BinaryTree.Super;
    */
    var Static = BinaryTree().static;
    $.initializeProperties(Static, BinaryTree, 'ES6', 'clone', 'is', 'hof', 'null');
    BinaryTree._ = _;
    return BinaryTree;
})();
exports.BinaryTree = BinaryTree;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinaryTree<T0>()*/)(value);
});
var nullBinaryTree = BinaryTree.null;
exports.default = BinaryTree;
