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
exports.AVLTreeExtension_Duplicate_Symbols = exports.AVLTreeExtension_Duplicate_Mixin = exports.AVLTreeExtension_Duplicate = void 0;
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
var AVLTree_1 = require("lib/DataStructure/AVLTree/AVLTree");
var BinaryTreeExtension_Duplicate_1 = require("lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate");
var BinaryTreeExtension_Duplicate_Height_Rotation_1 = require("lib/DataStructure/BinaryTree/Extension/Duplicate_Height_Rotation/BinaryTreeExtension_Duplicate_Height_Rotation");
var AVLTreeExtension_Duplicate_Symbols = {
    AVLTreeExtension_Duplicate: Symbol('AVLTreeExtension_Duplicate<TValue>'),
    TValue: Symbol('TValue'),
};
exports.AVLTreeExtension_Duplicate_Symbols = AVLTreeExtension_Duplicate_Symbols;
var _ = AVLTreeExtension_Duplicate_Symbols;
var _0 = AVLTree_1.AVLTreeSymbols;
var _1 = BinarySearchTreeExtension_Height_Rotation_1.BinarySearchTreeExtension_Height_Rotation_Symbols;
var _2 = BinarySearchTree_1.BinarySearchTreeSymbols;
var _3 = BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Symbols;
var _4 = BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Symbols;
var _5 = BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Symbols;
var _6 = BinaryTreeExtension_Duplicate_1.BinaryTreeExtension_Duplicate_Symbols;
var _7 = BinaryTreeExtension_Duplicate_Height_Rotation_1.BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
var _8 = BinaryTree_1.BinaryTreeSymbols;
var AVLTreeExtension_Duplicate_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) { return (U.apply(P.Tuple())(function (_a) {
    var AVLTreeExtension_Duplicate = new C.Class(function () {
        this[_.AVLTreeExtension_Duplicate] = true;
        this[_.TValue] = U.placeholder();
    });
    return AVLTreeExtension_Duplicate;
})); }); };
exports.AVLTreeExtension_Duplicate_Mixin = AVLTreeExtension_Duplicate_Mixin;
var AVLTreeExtension_Duplicate = (function () {
    var AVLTreeExtension_Duplicate;
    AVLTreeExtension_Duplicate = function () { return (function () {
        var AVLTreeExtension_Duplicate;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (AVLTreeExtension_Duplicate_Alias())(value); };
        AVLTreeExtension_Duplicate = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with((0, BinaryTreeExtension_Duplicate_1.BinaryTreeExtension_Duplicate_Mixin)(), (0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Mixin)(), (0, BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Mixin)(), (0, BinarySearchTree_1.BinarySearchTreeMixin)())
            .with((0, BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Mixin)())
            .with((0, BinarySearchTreeExtension_Height_Rotation_1.BinarySearchTreeExtension_Height_Rotation_Mixin)())
            .with((0, AVLTree_1.AVLTreeMixin)(), (0, BinaryTreeExtension_Duplicate_Height_Rotation_1.BinaryTreeExtension_Duplicate_Height_Rotation_Mixin)())
            .with(AVLTreeExtension_Duplicate_Mixin())
            .Class());
        return AVLTreeExtension_Duplicate;
    })(); };
    return P.Object.assign(AVLTreeExtension_Duplicate, {});
})();
exports.AVLTreeExtension_Duplicate = AVLTreeExtension_Duplicate;
var AVLTreeExtension_Duplicate_Alias = AVLTreeExtension_Duplicate;
