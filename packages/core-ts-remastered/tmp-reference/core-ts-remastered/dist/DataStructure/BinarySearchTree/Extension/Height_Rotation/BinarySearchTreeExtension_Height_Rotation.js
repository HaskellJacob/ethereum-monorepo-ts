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
exports.BinarySearchTreeExtension_Height_Rotation_Symbols = exports.BinarySearchTreeExtension_Height_Rotation_Mixin = exports.BinarySearchTreeExtension_Height_Rotation = void 0;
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
var BinarySearchTreeExtension_Height_Rotation_Symbols = {
    BinarySearchTreeExtension_Height_Rotation: Symbol('BinarySearchTreeExtension_Height_Rotation<TValue>'),
    TValue: Symbol('TValue')
};
exports.BinarySearchTreeExtension_Height_Rotation_Symbols = BinarySearchTreeExtension_Height_Rotation_Symbols;
var _ = BinarySearchTreeExtension_Height_Rotation_Symbols;
var _0 = BinarySearchTree_1.BinarySearchTreeSymbols;
var _1 = BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Symbols;
var _2 = BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Symbols;
var _3 = BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Symbols;
var _4 = BinaryTree_1.BinaryTreeSymbols;
var BinarySearchTreeExtension_Height_Rotation_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) {
    var BinarySearchTreeExtension_Height_Rotation = new C.Class(function () {
        this[_.BinarySearchTreeExtension_Height_Rotation] = true;
        this[_.TValue] = U.placeholder();
    });
    return BinarySearchTreeExtension_Height_Rotation;
}); };
exports.BinarySearchTreeExtension_Height_Rotation_Mixin = BinarySearchTreeExtension_Height_Rotation_Mixin;
var BinarySearchTreeExtension_Height_Rotation = (function () {
    var BinarySearchTreeExtension_Height_Rotation;
    BinarySearchTreeExtension_Height_Rotation = function () { return (function () {
        var BinarySearchTreeExtension_Height_Rotation;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinarySearchTreeExtension_Height_Rotation_Alias())(value); };
        BinarySearchTreeExtension_Height_Rotation = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with((0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Mixin)(), (0, BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Mixin)(), (0, BinarySearchTree_1.BinarySearchTreeMixin)())
            .with((0, BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Mixin)())
            .with(BinarySearchTreeExtension_Height_Rotation_Mixin())
            .Class());
        return BinarySearchTreeExtension_Height_Rotation;
    })(); };
    return P.Object.assign(BinarySearchTreeExtension_Height_Rotation, {});
})();
exports.BinarySearchTreeExtension_Height_Rotation = BinarySearchTreeExtension_Height_Rotation;
var BinarySearchTreeExtension_Height_Rotation_Alias = BinarySearchTreeExtension_Height_Rotation;
