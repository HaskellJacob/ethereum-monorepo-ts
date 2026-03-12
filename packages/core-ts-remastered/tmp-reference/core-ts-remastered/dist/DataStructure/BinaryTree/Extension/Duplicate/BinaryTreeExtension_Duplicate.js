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
exports.BinaryTreeExtension_Duplicate_Symbols = exports.BinaryTreeExtension_Duplicate_Mixin = exports.BinaryTreeExtension_Duplicate = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var Vector_1 = require("lib/DataStructure/Vector");
var BinaryTreeExtension_Duplicate_Symbols = {
    BinaryTreeExtension_Duplicate: Symbol('BinaryTreeExtension_Duplicate<TValue>'),
    TValue: Symbol('TValue'),
    values: Symbol('values'),
};
exports.BinaryTreeExtension_Duplicate_Symbols = BinaryTreeExtension_Duplicate_Symbols;
var _ = BinaryTreeExtension_Duplicate_Symbols;
var _0 = BinaryTree_1.BinaryTreeSymbols;
var BinaryTreeExtension_Duplicate_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) {
    var BinaryTreeExtension_Duplicate = new C.Class(function () {
        this[_.BinaryTreeExtension_Duplicate] = true;
        this[_.TValue] = U.placeholder();
        this[_.values] = new ((0, Vector_1.Vector)())([this[_0.value]]);
    });
    BinaryTreeExtension_Duplicate.prototype.BinaryTreeExtension_Duplicate = function (name) {
        return this[_[name]];
    };
    BinaryTreeExtension_Duplicate.prototype.setValue = function (value) {
        this[_.values].push(value);
        this[_0.value] = value;
    };
    BinaryTreeExtension_Duplicate.prototype.toLabel = function () {
        if (this.isNull()) {
            return 'null';
        }
        return "[".concat(this[_.values].map(function (value) { return "'".concat(value, "'"); }), "]");
    };
    BinaryTreeExtension_Duplicate.prototype.clone = function () {
        var clone;
        clone = U.define(function (f) { return function (tree, clone) {
            if (clone === void 0) { clone = f(); }
            if (tree && tree[_.values].length != 0) {
                var values = tree[_.values];
                var newTree_1 = enhanceThis(tree).newBinaryTree(values[0]);
                for (var i = 1, n = values.length; i ^ n; i++) {
                    newTree_1.setValue(values[i]);
                }
                newTree_1.setLeft(clone(tree[_0.left]));
                newTree_1.setRight(clone(tree[_0.right]));
                return newTree_1;
            }
            return null;
        }; });
        var newTree = clone(this);
        if (!newTree) {
            throw new Error("The tree cannot be cloned.");
        }
        return newTree;
    };
    return BinaryTreeExtension_Duplicate;
}); };
exports.BinaryTreeExtension_Duplicate_Mixin = BinaryTreeExtension_Duplicate_Mixin;
var BinaryTreeExtension_Duplicate = (function () {
    var BinaryTreeExtension_Duplicate;
    BinaryTreeExtension_Duplicate = function () { return (function () {
        var BinaryTreeExtension_Duplicate;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinaryTreeExtension_Duplicate_Alias())(value); };
        BinaryTreeExtension_Duplicate = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with(BinaryTreeExtension_Duplicate_Mixin())
            .Class());
        return BinaryTreeExtension_Duplicate;
    })(); };
    return P.Object.assign(BinaryTreeExtension_Duplicate, {});
})();
exports.BinaryTreeExtension_Duplicate = BinaryTreeExtension_Duplicate;
var BinaryTreeExtension_Duplicate_Alias = BinaryTreeExtension_Duplicate;
