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
exports.BinaryTreeExtension_Duplicate_Height_Rotation_Symbols = exports.BinaryTreeExtension_Duplicate_Height_Rotation_Mixin = exports.BinaryTreeExtension_Duplicate_Height_Rotation = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var Fluent_1 = require("lib/primitive/Fluent");
var impl_1 = require("lib/data-structure/BinaryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/Extension/Duplicate/impl");
var impl_3 = require("lib/data-structure/BinaryTree/Extension/Height/impl");
var impl_4 = require("lib/data-structure/BinaryTree/Extension/Rotation/impl");
var impl_5 = require("lib/data-structure/BinaryTree/Extension/Height_Rotation/impl");
var impl_6 = require("lib/data-structure/NAryTree/impl");
var BinaryTreeExtensionSymbols = {
    BinaryTreeExtension_Duplicate_Height_Rotation: Symbol('BinaryTreeExtension_Duplicate_Height_Rotation T0'),
    T0: Symbol('T0'),
};
exports.BinaryTreeExtension_Duplicate_Height_Rotation_Symbols = BinaryTreeExtensionSymbols;
var _ = BinaryTreeExtensionSymbols;
var BinaryTreeExtension = (function () {
    var BinaryTreeExtension = (function () {
        return (0, common_1.$applyL)(impl_6.NAryTree.Super())((0, common_1.$applyR)(function (_) { return (0, Fluent_1.$Fluent_1_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return ((0, common_1.$applyL)(_)((0, common_1.$applyR)(function (_) { return (0, impl_6.NAryTreeMixin)()(_); }))((0, common_1.$applyR)(function (_) { return (0, impl_1.BinaryTreeMixin)()(_); }))((0, common_1.$applyR)(function (_) { return (0, impl_2.BinaryTreeExtension_Duplicate_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return ((0, common_1.$applyL)(_)((0, common_1.$applyR)(function (_) { return (0, impl_3.BinaryTreeExtension_Height_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return (0, impl_4.BinaryTreeExtension_Rotation_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return (0, impl_5.BinaryTreeExtension_Height_Rotation_Mixin)()(_); }))(function (_) { return _; })); }))((0, common_1.$applyR)(function (_) { return BinaryTreeExtensionMixin()(_); }))(function (_) { return _; })); }))(function (_) { return _; });
    });
    return TP.Object.assign(BinaryTreeExtension, (0, common_1.$create)({}));
})();
exports.BinaryTreeExtension_Duplicate_Height_Rotation = BinaryTreeExtension;
var BinaryTreeExtensionMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.BinaryTreeExtension_Duplicate_Height_Rotation] = true;
    }), function (BinaryTree) {
        return BinaryTree;
    });
});
exports.BinaryTreeExtension_Duplicate_Height_Rotation_Mixin = BinaryTreeExtensionMixin;
