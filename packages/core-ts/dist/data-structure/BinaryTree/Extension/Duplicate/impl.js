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
exports.BinaryTreeExtension_Duplicate_Symbols = exports.BinaryTreeExtension_Duplicate_Mixin = exports.BinaryTreeExtension_Duplicate = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var Fluent_1 = require("lib/primitive/Fluent");
var ArrayProxy_1 = require("lib/primitive/ArrayProxy");
var impl_1 = require("lib/data-structure/BinaryTree/impl");
var impl_2 = require("lib/data-structure/NAryTree/impl");
var BinaryTreeExtensionSymbols = {
    BinaryTreeExtension_Duplicate: Symbol('BinaryTreeExtension_Duplicate T0'),
    T0: Symbol('T0'),
    values: Symbol('BinaryTreeExtension_Duplicate.values'),
};
exports.BinaryTreeExtension_Duplicate_Symbols = BinaryTreeExtensionSymbols;
var _ = BinaryTreeExtensionSymbols;
var _0 = impl_1.BinaryTreeSymbols;
var BinaryTreeExtension = (function () {
    var BinaryTreeExtension = (function () {
        return (0, common_1.$applyL)(impl_2.NAryTree.Super())((0, common_1.$applyR)(function (_) { return (0, Fluent_1.$Fluent_1_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return ((0, common_1.$applyL)(_)((0, common_1.$applyR)(function (_) { return (0, impl_2.NAryTreeMixin)()(_); }))((0, common_1.$applyR)(function (_) { return (0, impl_1.BinaryTreeMixin)()(_); }))((0, common_1.$applyR)(function (_) { return BinaryTreeExtensionMixin()(_); }))(function (_) { return _; })); }))(function (_) { return _; });
    });
    return TP.Object.assign(BinaryTreeExtension, (0, common_1.$create)({}));
})();
exports.BinaryTreeExtension_Duplicate = BinaryTreeExtension;
var BinaryTreeExtensionMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.BinaryTreeExtension_Duplicate] = true;
        this[_.values] = new ArrayProxy_1.Array();
    }), function (BinaryTreeExtension) {
        BinaryTreeExtension.prototype.BinaryTreeExtension_Duplicate = function (key) {
            return this[_[key]];
        };
        BinaryTreeExtension.prototype.setValue = function (value) {
            this.BinaryTree('setValue')(value);
            this[_.values].push(value);
        };
        BinaryTreeExtension.prototype.toLabel = function () {
            if (this.isNull()) {
                return 'null';
            }
            return "[".concat(this[_.values].map(function (value) { return "'".concat(value, "'"); }), "]");
        };
        BinaryTreeExtension.prototype.clone = function () {
            var clone;
            clone = (0, common_1.$define)(function (f) { return function (tree, clone) {
                if (clone === void 0) { clone = f(); }
                if (tree && tree[_.values].length != 0) {
                    var values = tree[_.values];
                    var newTree_1 = tree.newNAryTree(values[0]);
                    for (var i = 1, n = values.length; i ^ n; i++) {
                        newTree_1.setValue(values[i]);
                    }
                    newTree_1.setLeft(clone(tree._BinaryTree('left')));
                    newTree_1.setRight(clone(tree._BinaryTree('right')));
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
        return BinaryTreeExtension;
    });
});
exports.BinaryTreeExtension_Duplicate_Mixin = BinaryTreeExtensionMixin;
