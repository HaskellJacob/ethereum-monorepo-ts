"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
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
exports.AVLTreeSymbols = exports.AVLTreeMixin = exports.AVLTree = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var BinaryTreeExtension_Height_1 = require("lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height");
var BinaryTreeExtension_Rotation_1 = require("lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation");
var BinarySearchTree_1 = require("lib/DataStructure/BinarySearchTree/BinarySearchTree");
var BinaryTreeExtension_Height_Rotation_1 = require("lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation");
var BinarySearchTreeExtension_Height_Rotation_1 = require("lib/DataStructure/BinarySearchTree/Extension/Height_Rotation/BinarySearchTreeExtension_Height_Rotation");
var AVLTreeSymbols = {
    AVLTree: Symbol('AVLTree<TValue>'),
    TValue: Symbol('TValue'),
};
exports.AVLTreeSymbols = AVLTreeSymbols;
var _ = AVLTreeSymbols;
var _0 = BinarySearchTreeExtension_Height_Rotation_1.BinarySearchTreeExtension_Height_Rotation_Symbols;
var _1 = BinarySearchTree_1.BinarySearchTreeSymbols;
var _2 = BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Symbols;
var _3 = BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Symbols;
var _4 = BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Symbols;
var _5 = BinaryTree_1.BinaryTreeSymbols;
var AVLTreeMixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) { return (U.apply(P.Tuple((0, BinarySearchTree_1.BinarySearchTree)(), (0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height)(), BinaryTreeExtension_Height_1.BinaryTreeExtension_Height.height))(function (_a) {
    var BinarySearchTree = _a[0], BinaryTreeExtension_Height = _a[1], height = _a[2];
    var AVLTree = new C.Class(function () {
        this[_.AVLTree] = true;
        this[_.TValue] = U.placeholder();
    });
    AVLTree.prototype.balanceFactor = function () {
        return height(this[_5.left]) - height(this[_5.right]);
    };
    AVLTree.prototype.insert = function (value) {
        var balance = (function (tree) {
            while (tree) {
                var balanceFactor = tree.balanceFactor();
                if (balanceFactor > 1 && tree[_5.left]) {
                    if (value < tree[_5.left][_5.value]) {
                        tree.rotateRight();
                    }
                    else {
                        tree[_5.left].rotateLeft();
                        tree.rotateRight();
                    }
                }
                else if (balanceFactor < -1 && tree[_5.right]) {
                    if (value > tree[_5.right][_5.value]) {
                        tree.rotateLeft();
                    }
                    else {
                        tree[_5.right].rotateRight();
                        tree.rotateLeft();
                    }
                }
                tree = tree[_5.parent];
            }
        });
        balance = function (tree) {
            if (tree) {
                tree.balance();
            }
        };
        var insertedTree = new C.Fn(BinarySearchTree.prototype.insert).apply(this, [value]);
        balance(insertedTree[_5.parent]);
        return insertedTree;
    };
    AVLTree.prototype.remove = function (value) {
        var tree = this.find(value);
        if (tree) {
            var removedTree = new C.Fn(BinarySearchTree.prototype.remove).apply(tree, [value]);
            var parent = tree.BinaryTree('parent');
            if (parent) {
                parent.balance();
            }
            return removedTree;
        }
        return null;
    };
    AVLTree.prototype.balance = function () {
        var balance = (function (tree) {
            while (tree) {
                var balanceFactor = tree.balanceFactor();
                if (balanceFactor > 1 && tree[_5.left]) {
                    if (tree[_5.left].balanceFactor() > 0) {
                        tree.rotateRight();
                    }
                    else {
                        tree[_5.left].rotateLeft();
                        tree.rotateRight();
                    }
                }
                else if (balanceFactor < -1 && tree[_5.right]) {
                    if (tree[_5.right].balanceFactor() < 0) {
                        tree.rotateLeft();
                    }
                    else {
                        tree[_5.right].rotateRight();
                        tree.rotateLeft();
                    }
                }
                else {
                    tree = tree[_5.parent];
                }
            }
        });
        return balance(this);
    };
    AVLTree.prototype.validateHeight = function () {
        var isValid = true;
        this.computeHeight(function (tree, height) {
            isValid && (isValid = tree[_3.height] == height);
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
})); }); };
exports.AVLTreeMixin = AVLTreeMixin;
var AVLTree = (function () {
    var AVLTree;
    AVLTree = function () { return (function () {
        var AVLTree;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (AVLTreeAlias())(value); };
        AVLTree = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with((0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Mixin)(), (0, BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Mixin)(), (0, BinarySearchTree_1.BinarySearchTreeMixin)())
            .with((0, BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Mixin)())
            .with((0, BinarySearchTreeExtension_Height_Rotation_1.BinarySearchTreeExtension_Height_Rotation_Mixin)())
            .with(AVLTreeMixin())
            .Class());
        return AVLTree;
    })(); };
    return P.Object.assign(AVLTree, {});
})();
exports.AVLTree = AVLTree;
var AVLTreeAlias = AVLTree;
