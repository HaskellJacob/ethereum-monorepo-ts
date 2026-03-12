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
exports.AVLTreeInternalKeys = exports.AVLTreeMixinPlus = exports.AVLTreeMixin = exports.AVLTree = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/Extension/Height/impl");
var impl_3 = require("lib/data-structure/BinarySearchTree/Extension/Height_Rotation/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var AVLTreeInternalKeys = {
    AVLTree: Symbol(),
};
exports.AVLTreeInternalKeys = AVLTreeInternalKeys;
var _ = AVLTreeInternalKeys;
var AVLTreeMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.AVLTree] = true;
    }), function (AVLTree) {
        AVLTree.prototype.AVLTree = (0, common_1.callMethod)(AVLTree, _);
        var Static = AVLTree.prototype.AVLTree.static;
        Static = AVLTree.prototype.AVLTree.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.AVLTree] === true;
        });
        var height = impl_2.BinaryTreeExtension_Height.height;
        AVLTree.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        AVLTree.prototype.newNAryTree = function (value) {
            return this.BinarySearchTreeExtension_Height_Rotation()('newNAryTree')(value);
        };
        AVLTree.prototype.clone = function () {
            return this.BinarySearchTreeExtension_Height_Rotation()('clone')();
        };
        AVLTree.prototype.balanceFactor = function () {
            return height(this.BinaryTree('_')('left')) - height(this.BinaryTree('_')('right'));
        };
        AVLTree.prototype.insert = function (value) {
            var balance;
            balance = function (tree) {
                var left = null;
                var right = null;
                while (tree) {
                    var balanceFactor = tree.balanceFactor();
                    if (balanceFactor > 1 && (left = tree.BinaryTree('_')('left'))) {
                        if (value < left.BinaryTree('_')('value')) {
                            tree.rotateRight();
                        }
                        else {
                            left.rotateLeft();
                            tree.rotateRight();
                        }
                    }
                    else if (balanceFactor < -1 && (right = tree.BinaryTree('_')('right'))) {
                        if (value > right.BinaryTree('_')('value')) {
                            tree.rotateLeft();
                        }
                        else {
                            right.rotateRight();
                            tree.rotateLeft();
                        }
                    }
                    tree = tree.BinaryTree('_')('parent');
                }
            };
            balance = function (tree) {
                if (tree) {
                    tree.balance();
                }
            };
            var insertedTree = this.BinarySearchTree()('insert')(value);
            balance(insertedTree.BinaryTree('_')('parent'));
            return insertedTree;
        };
        AVLTree.prototype.remove = function (value) {
            var tree = this.find(value);
            if (tree) {
                var removedTree = tree.BinarySearchTree()('remove')(value);
                var parent = tree.BinaryTree('_')('parent');
                if (parent) {
                    parent.balance();
                }
                return removedTree;
            }
            return null;
        };
        AVLTree.prototype.balance = function () {
            var balance;
            balance = function (tree) {
                var left = null;
                var right = null;
                while (tree) {
                    var balanceFactor = tree.balanceFactor();
                    if (balanceFactor > 1 && (left = tree.BinaryTree('_')('left'))) {
                        if (left.balanceFactor() > 0) {
                            tree.rotateRight();
                        }
                        else {
                            left.rotateLeft();
                            tree.rotateRight();
                        }
                    }
                    else if (balanceFactor < -1 && (right = tree.BinaryTree('_')('right'))) {
                        if (right.balanceFactor() < 0) {
                            tree.rotateLeft();
                        }
                        else {
                            right.rotateRight();
                            tree.rotateLeft();
                        }
                    }
                    else {
                        tree = tree.BinaryTree('_')('parent');
                    }
                }
            };
            return balance(this);
        };
        AVLTree.prototype.validateHeight = function () {
            var isValid = true;
            this.computeHeight(function (tree, height) {
                isValid && (isValid = tree.BinaryTreeExtension_Height('_')('height') == height);
            });
            return isValid;
        };
        AVLTree.prototype.validateBalance = function () {
            return this.isBalanced();
        };
        AVLTree.prototype.isBalanced = function (onEncounterImbalance) {
            if (onEncounterImbalance === void 0) { onEncounterImbalance = function () { }; }
            var isBalanced = true;
            this.breadthFirstSearch(function (tree) {
                if (tree.balanceFactor() < -1 || tree.balanceFactor() > 1) {
                    onEncounterImbalance(tree);
                    isBalanced = false;
                }
                return !isBalanced;
            });
            return isBalanced;
        };
        return AVLTree;
    });
});
exports.AVLTreeMixin = AVLTreeMixin;
var AVLTreeMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_3.BinarySearchTreeExtension_Height_Rotation_MixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose(AVLTreeMixin())(_); }))(function (_) { return _; });
});
exports.AVLTreeMixinPlus = AVLTreeMixinPlus;
var AVLTree = (function () {
    var AVLTree;
    AVLTree = (function () {
        var AVLTree;
        AVLTree = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return AVLTreeMixinPlus()(_); }))(function (_) { return _; });
        })();
        var cloneAVLTree = function () { return AVLTreeThunk(); };
        cloneAVLTree = function () {
            var NextAVLTree = AVLTreeThunk();
            var callMethod = NextAVLTree.prototype.AVLTree;
            $.Class.clone(AVLTree, NextAVLTree);
            NextAVLTree.prototype.AVLTree = callMethod;
            return NextAVLTree;
        };
        AVLTree.static = AVLTree.prototype.AVLTree.static;
        AVLTree.static.static = AVLTree.static;
        AVLTree.static.ES6 = AVLTree;
        AVLTree.static.clone = cloneAVLTree;
        AVLTree.static.hof = {};
        $.initializeProperties(AVLTree.static, AVLTree);
        return AVLTree;
    });
    var AVLTreeThunk = AVLTree;
    var Static = AVLTree().static;
    $.initializeProperties(Static, AVLTree);
    return AVLTree;
})();
exports.AVLTree = AVLTree;
exports.default = AVLTree;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || AVLTree<T0>()*/)(value);
});
