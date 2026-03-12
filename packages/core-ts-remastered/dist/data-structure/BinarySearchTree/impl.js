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
exports.BinarySearchTreeInternalKeys = exports.BinarySearchTreeMixinPlus = exports.BinarySearchTreeMixin = exports.BinarySearchTree = void 0;
var TG = __importStar(require("lib/type-guard"));
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/impl");
var impl_3 = require("lib/data-structure/Array/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinarySearchTreeInternalKeys = {
    BinarySearchTree: Symbol(),
    less: Symbol(),
    setNewlyInserted: Symbol(),
};
exports.BinarySearchTreeInternalKeys = BinarySearchTreeInternalKeys;
var _ = BinarySearchTreeInternalKeys;
var BinarySearchTreeMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinarySearchTree] = true;
        //this[_.less] = (a, b) => a < b;
        this[_.setNewlyInserted](this);
    }), function (BinarySearchTree) {
        BinarySearchTree.prototype.BinarySearchTree = (0, common_1.callMethod)(BinarySearchTree, _);
        var Static = BinarySearchTree.prototype.BinarySearchTree.static;
        Static = BinarySearchTree.prototype.BinarySearchTree.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinarySearchTree] === true;
        });
        var Range = $.Range();
        Range.static.lt = function (value0, value1) {
            return BinarySearchTree.prototype.less()(value0, value1);
        };
        Range.static.add = function (value0, value1) {
            return value0 + value1;
        };
        BinarySearchTree.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        BinarySearchTree.prototype.newNAryTree = function (value) {
            var tree = this.BinaryTree()('newNAryTree')(value);
            tree.setLess(this.BinarySearchTree('_')('less'));
            //this[_.setNewlyInserted](tree);
            return tree;
        };
        BinarySearchTree.prototype.clone = function () {
            return this.BinaryTree()('clone')();
        };
        BinarySearchTree.prototype[_.less] = function (a, b) { return a < b; };
        BinarySearchTree.prototype.less = function () {
            return this[_.less];
        };
        BinarySearchTree.prototype.setLess = function (less) {
            if (this.BinaryTree('_')('left') || this.BinaryTree('_')('right')) {
                // rebuild tree
                throw new Error();
            }
            this[_.less] = less;
        };
        BinarySearchTree.prototype.valueWiseLess = BinarySearchTree.prototype.less;
        BinarySearchTree.prototype.valueWiseEqual = function () {
            var _this = this;
            return function (a, b) { return !(_this.less()(a, b) || _this.less()(b, a)); };
        };
        BinarySearchTree.prototype.insert = function (value) {
            var _this = this;
            var insert;
            insert = $.Y(function (insert) { return function (tree) {
                var pointer = null;
                if (_this.less()(value, tree.BinaryTree('_')('value'))) {
                    if (pointer = tree.BinaryTree('_')('left')) {
                        return insert(pointer);
                    }
                    else {
                        var left = tree.newNAryTree(value);
                        tree.setLeft(left);
                        return left;
                    }
                }
                else if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                    if (pointer = tree.BinaryTree('_')('right')) {
                        return insert(pointer);
                    }
                    else {
                        var right = tree.newNAryTree(value);
                        tree.setRight(right);
                        return right;
                    }
                }
                tree.setValue(value);
                return tree;
            }; });
            insert = function (tree) {
                var insert;
                insert = $.Y.trampoline($.Y.Gen_cps(function (insert, _a) {
                    var tree = _a[0], _b = _a[1], cont = _b === void 0 ? (function (_) { return _; }) : _b;
                    var pointer = null;
                    if (_this.less()(value, tree.BinaryTree('_')('value'))) {
                        if (pointer = tree.BinaryTree('_')('left')) {
                            return 0 ||
                                insert(pointer, cont);
                        }
                        else {
                            var left = tree.newNAryTree(value);
                            tree.setLeft(left);
                            return 0 ||
                                cont(left);
                        }
                    }
                    else if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                        if (pointer = tree.BinaryTree('_')('right')) {
                            return 0 ||
                                insert(pointer, cont);
                        }
                        else {
                            var right = tree.newNAryTree(value);
                            tree.setRight(right);
                            return 0 ||
                                cont(right);
                        }
                    }
                    tree.setValue(value);
                    return 0 ||
                        cont(tree);
                }));
                return insert(tree);
            };
            this[_.setNewlyInserted](null);
            return insert(this);
        };
        BinarySearchTree.prototype.find = function (value) {
            var _this = this;
            var find;
            find = $.Y(function (find) { return function (tree) {
                var pointer = null;
                if (_this.less()(value, tree.BinaryTree('_')('value'))) {
                    if (pointer = tree.BinaryTree('_')('left')) {
                        return find(pointer);
                    }
                }
                else if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                    if (pointer = tree.BinaryTree('_')('right')) {
                        return find(pointer);
                    }
                }
                else {
                    return tree;
                }
                return null;
            }; });
            find = $.Y.trampoline($.Y.Gen_tailrec(function (find, _a) {
                var tree = _a[0];
                var pointer = null;
                if (_this.less()(value, tree.BinaryTree('_')('value'))) {
                    if (pointer = tree.BinaryTree('_')('left')) {
                        return find(pointer);
                    }
                }
                else if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                    if (pointer = tree.BinaryTree('_')('right')) {
                        return find(pointer);
                    }
                }
                else {
                    return tree;
                }
                return null;
            }));
            return find(this);
        };
        BinarySearchTree.prototype.findClosest = function (value) {
            var _this = this;
            var findClosest;
            findClosest = $.Y(function (findClosest) { return function (tree) {
                var pointer = null;
                if (_this.less()(value, tree.BinaryTree('_')('value'))) {
                    if (pointer = tree.BinaryTree('_')('left')) {
                        return findClosest(pointer);
                    }
                }
                else if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                    if (pointer = tree.BinaryTree('_')('right')) {
                        return findClosest(pointer);
                    }
                }
                return tree;
            }; });
            return findClosest(this);
        };
        BinarySearchTree.prototype.min = function () {
            return this.inorderMin();
        };
        BinarySearchTree.prototype.max = function () {
            return this.inorderMax();
        };
        BinarySearchTree.prototype.successor = function () {
            return this.inorderSuccessor();
        };
        BinarySearchTree.prototype.predecessor = function () {
            return this.inorderPredecessor();
        };
        BinarySearchTree.prototype.remove = function (value) {
            var treeTransplantL = null;
            var treeTransplantR = null;
            var tree = this.find(value);
            if (tree) {
                var left = null;
                var right = null;
                if (!(left = tree.BinaryTree('_')('left'))) {
                    treeTransplantL = tree.transplant(treeTransplantR = tree.BinaryTree('_')('right'));
                }
                else if (!(right = tree.BinaryTree('_')('right'))) {
                    treeTransplantL = tree.transplant(treeTransplantR = left);
                }
                else {
                    var successor = right.min();
                    if (successor.BinaryTree('_')('parent') !== tree) {
                        // successor is detached since successor.parent cannot be null
                        successor.transplant(successor.BinaryTree('_')('right'));
                        successor.setRight(right);
                    }
                    successor.setLeft(left);
                    treeTransplantL = tree.transplant(treeTransplantR = successor);
                }
                if (tree.BinaryTree('_')('parent')) {
                    tree.setLeft(null);
                    tree.setRight(null);
                }
                if (tree === treeTransplantL)
                    return treeTransplantR;
                return tree;
            }
            return null;
        };
        BinarySearchTree.prototype.validateBST = function (method) {
            var _this = this;
            if (method === void 0) { method = 'efficient_lowerUpperLimits'; }
            var naiveValidate;
            naiveValidate = function (tree) {
                var validate;
                validate = $.Y(function (validate) { return function (tree) {
                    if (tree) {
                        if (valid(tree.BinaryTree('_')('left'), tree.BinaryTree('_')('value'), true) &&
                            valid(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), false)) {
                            return validate(tree.BinaryTree('_')('left')) && validate(tree.BinaryTree('_')('right'));
                        }
                        return false;
                    }
                    return true;
                }; });
                validate = function (tree) {
                    var validate;
                    validate = $.Y.trampoline($.Y.Gen_cps(function (validate, _a) {
                        var tree = _a[0], _b = _a[1], cont = _b === void 0 ? (function (_) { return _; }) : _b;
                        if (tree) {
                            if (valid(tree.BinaryTree('_')('left'), tree.BinaryTree('_')('value'), true) &&
                                valid(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), false)) {
                                return 0 ||
                                    validate(tree.BinaryTree('_')('left'), function (leftIsValid) { return (validate(tree.BinaryTree('_')('right'), function (rightIsValid) { return (cont(leftIsValid && rightIsValid)); })); });
                            }
                            return 0 ||
                                cont(false);
                        }
                        return 0 ||
                            cont(true);
                    }));
                    return validate(tree);
                };
                var valid;
                valid = $.Y(function (valid) { return function (tree, value, isLessThan) {
                    if (tree) {
                        if (isLessThan) {
                            if (!_this.less()(tree.BinaryTree('_')('value'), value)) {
                                return 0 ||
                                    false;
                            }
                        }
                        else {
                            if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                                return 0 ||
                                    false;
                            }
                        }
                        return 0 ||
                            valid(tree.BinaryTree('_')('left'), value, isLessThan) &&
                                valid(tree.BinaryTree('_')('right'), value, isLessThan);
                    }
                    return 0 ||
                        true;
                }; });
                valid = function (tree, value, isLessThan) {
                    var valid;
                    valid = $.Y.trampoline($.Y.Gen_cps(function (valid, _a) {
                        var tree = _a[0], value = _a[1], isLessThan = _a[2], _b = _a[3], cont = _b === void 0 ? (function (_) { return _; }) : _b;
                        if (tree) {
                            if (isLessThan) {
                                if (!_this.less()(tree.BinaryTree('_')('value'), value)) {
                                    return 0 ||
                                        cont(false);
                                }
                            }
                            else {
                                if (_this.less()(tree.BinaryTree('_')('value'), value)) {
                                    return 0 ||
                                        cont(false);
                                }
                            }
                            return 0 ||
                                valid(tree.BinaryTree('_')('left'), value, isLessThan, function (leftIsValid) { return (valid(tree.BinaryTree('_')('right'), value, isLessThan, function (rightIsValid) { return (cont(leftIsValid && rightIsValid)); })); });
                        }
                        return 0 ||
                            cont(true);
                    }));
                    return valid(tree, value, isLessThan);
                };
                return validate(tree);
            };
            var efficientValidate_lowerUpperLimits;
            efficientValidate_lowerUpperLimits = function (tree) {
                var validate;
                validate = $.Y(function (validate) { return function (tree, low, high) {
                    if (tree) {
                        if (typeof low !== 'undefined' && !_this.less()(low, tree.BinaryTree('_')('value'))) {
                            return false;
                        }
                        if (typeof high !== 'undefined' && _this.less()(high, tree.BinaryTree('_')('value'))) {
                            return false;
                        }
                        return 0 ||
                            validate(tree.BinaryTree('_')('left'), low, tree.BinaryTree('_')('value')) &&
                                validate(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), high);
                    }
                    return true;
                }; });
                validate = function (tree, low, high) {
                    var validate;
                    validate = $.Y.trampoline($.Y.Gen_cps(function (validate, _a) {
                        var tree = _a[0], low = _a[1], high = _a[2], _b = _a[3], cont = _b === void 0 ? (function (_) { return _; }) : _b;
                        if (tree) {
                            if (typeof low !== 'undefined' && !_this.less()(low, tree.BinaryTree('_')('value'))) {
                                return 0 ||
                                    cont(false);
                            }
                            if (typeof high !== 'undefined' && _this.less()(high, tree.BinaryTree('_')('value'))) {
                                return 0 ||
                                    cont(false);
                            }
                            return 0 ||
                                validate(tree.BinaryTree('_')('left'), low, tree.BinaryTree('_')('value'), function (leftIsValid) { return (validate(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), high, function (rightIsValid) { return (cont(leftIsValid && rightIsValid)); })); });
                        }
                        return 0 ||
                            cont(true);
                    }));
                    return validate(tree, low, high);
                };
                return validate(tree);
            };
            var efficientValidate_inorderTraverse;
            efficientValidate_inorderTraverse = function (tree) {
                var validate;
                validate = $.Y(function (validate) { return function (tree) {
                    if (tree) {
                        var prev_1 = null;
                        var isInvalid = (tree.inorderTraverse_(function (tree) {
                            var doBreak = false;
                            if (prev_1) {
                                if (!_this.less()(prev_1.BinaryTree('_')('value'), tree.BinaryTree('_')('value'))) {
                                    doBreak = true;
                                }
                            }
                            prev_1 = tree;
                            return doBreak;
                        }));
                        return !isInvalid;
                    }
                    return true;
                }; });
                return validate(tree);
            };
            if (method === 'naive')
                return naiveValidate(this);
            if (method === 'efficient_lowerUpperLimits')
                return efficientValidate_lowerUpperLimits(this);
            if (method === 'efficient_inorderTraverse')
                return efficientValidate_inorderTraverse(this);
            return naiveValidate(this);
        };
        BinarySearchTree.prototype.equal = function (another) {
            return 0 ||
                this.inorderEqual(another) &&
                    this.preorderEqual(another) &&
                    this.postorderEqual(another);
        };
        BinarySearchTree.prototype.inorderEqual = function (another) {
            var inorderEqual = (function () { return true; });
            inorderEqual =
                $.applyL(inorderEqual)(function (inorderEqual) { return function (tree0, tree1) {
                    var nextInorderEqual;
                    nextInorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.inorderMin(); }, function (tree) { return tree.inorderSuccessor(); }, shallowEqual)); };
                    return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
                }; });
            inorderEqual =
                $.applyL(inorderEqual)(function (inorderEqual) { return function (tree0, tree1) {
                    var nextInorderEqual;
                    nextInorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.inorderMax(); }, function (tree) { return tree.inorderPredecessor(); }, shallowEqual)); };
                    return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
                }; });
            return inorderEqual(this, another);
        };
        BinarySearchTree.prototype.preorderEqual = function (another) {
            var preorderEqual = (function () { return true; });
            preorderEqual =
                $.applyL(preorderEqual)(function (preorderEqual) { return function (tree0, tree1) {
                    var nextPreorderEqual;
                    nextPreorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.preorderMin(); }, function (tree) { return tree.preorderSuccessor(); }, shallowEqual)); };
                    return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
                }; });
            preorderEqual =
                $.applyL(preorderEqual)(function (preorderEqual) { return function (tree0, tree1) {
                    var nextPreorderEqual;
                    nextPreorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.preorderMax(); }, function (tree) { return tree.preorderPredecessor(); }, shallowEqual)); };
                    return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
                }; });
            return preorderEqual(this, another);
        };
        BinarySearchTree.prototype.postorderEqual = function (another) {
            var postorderEqual = (function () { return true; });
            postorderEqual =
                $.applyL(postorderEqual)(function (postorderEqual) { return function (tree0, tree1) {
                    var nextPostorderEqual;
                    nextPostorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.postorderMin(); }, function (tree) { return tree.postorderSuccessor(); }, shallowEqual)); };
                    return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
                }; });
            postorderEqual =
                $.applyL(postorderEqual)(function (postorderEqual) { return function (tree0, tree1) {
                    var nextPostorderEqual;
                    nextPostorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.postorderMax(); }, function (tree) { return tree.postorderPredecessor(); }, shallowEqual)); };
                    return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
                }; });
            return postorderEqual(this, another);
        };
        BinarySearchTree.prototype.compare = function (another, begin, next, compare) {
            var deepCompare;
            deepCompare = function (tree0, tree1) {
                var isEqual = true;
                var iterTree0 = begin(tree0);
                var iterTree1 = begin(tree1);
                while (iterTree0 && iterTree1) {
                    if (!compare(iterTree0, iterTree1)) {
                        isEqual = false;
                        break;
                    }
                    iterTree0 = next(iterTree0);
                    iterTree1 = next(iterTree1);
                }
                if (isEqual && (iterTree0 || iterTree1)) {
                    isEqual = false;
                }
                return isEqual;
            };
            return deepCompare(this, another);
        };
        BinarySearchTree.prototype.findInsertionRange = function () {
            var findInsertionRange;
            findInsertionRange = $.Y(function (findRange) { return function (tree, acc) {
                if (acc === void 0) { acc = new Range; }
                var parent = tree.BinaryTree('_')('parent');
                if (parent) {
                    var value = parent.BinaryTree('_')('value');
                    if (parent.BinaryTree('_')('left') === tree) {
                        var maxValue = acc.max;
                        if (TG.Undefined().guard(maxValue) || parent.less()(value, maxValue)) {
                            return 0 ||
                                findRange(parent, acc.setMax(value));
                        }
                    }
                    else if (parent.BinaryTree('_')('right') === tree) {
                        var minValue = acc.min;
                        if (TG.Undefined().guard(minValue) || parent.less()(minValue, value)) {
                            return 0 ||
                                findRange(parent, acc.setMin(value));
                        }
                    }
                }
                return 0 ||
                    acc;
            }; });
            var range = findInsertionRange(this);
            return range;
        };
        BinarySearchTree.prototype.shallowEqual = function (another) {
            return shallowEqual(this, another);
        };
        BinarySearchTree.prototype.isNewlyInserted = function () {
            return this === treeNewlyInserted;
        };
        var shallowEqual;
        shallowEqual = function (tree0, tree1) { return (new impl_3.Array.ES6([tree0.less(), tree1.less()])
            .reduceL(true, function (isEqual, less) { return (isEqual &&
            !(less(tree0.BinaryTree('_')('value'), tree1.BinaryTree('_')('value')) ||
                less(tree1.BinaryTree('_')('value'), tree0.BinaryTree('_')('value')))); })); };
        var treeNewlyInserted = null;
        BinarySearchTree.prototype[_.setNewlyInserted] = function (tree) { treeNewlyInserted = tree; };
        Static.getNewlyInserted = function () { return treeNewlyInserted; };
        return BinarySearchTree;
    });
});
exports.BinarySearchTreeMixin = BinarySearchTreeMixin;
var BinarySearchTreeMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_2.BinaryTreeMixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinarySearchTreeMixin())(_); }))(function (_) { return _; });
});
exports.BinarySearchTreeMixinPlus = BinarySearchTreeMixinPlus;
var BinarySearchTree = (function () {
    var BinarySearchTree;
    BinarySearchTree = (function () {
        var BinarySearchTree;
        BinarySearchTree = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return BinarySearchTreeMixinPlus()(_); }))(function (_) { return _; });
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return (0, impl_1.NAryTreeMixin)()(_); }))($.applyR(function (_) { return (0, impl_2.BinaryTreeMixin)()(_); }))($.applyR(function (_) { return BinarySearchTreeMixin()(_); }))(function (_) { return _; });
        })();
        var cloneBinarySearchTree = function () { return BinarySearchTreeThunk(); };
        cloneBinarySearchTree = function () {
            var NextBinarySearchTree = BinarySearchTreeThunk();
            var callMethod = NextBinarySearchTree.prototype.BinarySearchTree;
            $.Class.clone(BinarySearchTree, NextBinarySearchTree);
            NextBinarySearchTree.prototype.BinarySearchTree = callMethod;
            return NextBinarySearchTree;
        };
        BinarySearchTree.static = BinarySearchTree.prototype.BinarySearchTree.static;
        BinarySearchTree.static.static = BinarySearchTree.static;
        BinarySearchTree.static.ES6 = BinarySearchTree;
        BinarySearchTree.static.clone = cloneBinarySearchTree;
        BinarySearchTree.static.hof = {};
        $.initializeProperties(BinarySearchTree.static, BinarySearchTree);
        return BinarySearchTree;
    });
    var BinarySearchTreeThunk = BinarySearchTree;
    /*
    BinarySearchTree.Super = (
      <BinarySearchTree extends NAryTree.Kind, T0>():
      $.Class<BinarySearchTree.Template.Super<BinarySearchTree, T0>, [value: T0]> =>
      $.applyL
      (new $.Class<BinarySearchTree.Template.Super<BinarySearchTree, T0>, [value: T0]>(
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
    let BinarySearchTreeSuper = BinarySearchTree.Super;
    */
    var Static = BinarySearchTree().static;
    $.initializeProperties(Static, BinarySearchTree, 'ES6', 'clone', 'is', 'hof');
    return BinarySearchTree;
})();
exports.BinarySearchTree = BinarySearchTree;
exports.default = BinarySearchTree;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinarySearchTree<T0>()*/)(value);
});
