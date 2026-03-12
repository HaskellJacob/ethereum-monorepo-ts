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
exports.BinarySearchTreeExtension_Height_Rotation_InternalKeys = exports.BinarySearchTreeExtension_Height_Rotation_MixinPlus = exports.BinarySearchTreeExtension_Height_Rotation_Mixin = exports.BinarySearchTreeExtension_Height_Rotation = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/impl");
var impl_3 = require("lib/data-structure/BinaryTree/Extension/Height/impl");
var impl_4 = require("lib/data-structure/BinaryTree/Extension/Rotation/impl");
var impl_5 = require("lib/data-structure/BinaryTree/Extension/Height_Rotation/impl");
var impl_6 = require("lib/data-structure/BinarySearchTree/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinarySearchTreeExtensionInternalKeys = {
    BinarySearchTreeExtension_Height_Rotation: Symbol(),
};
exports.BinarySearchTreeExtension_Height_Rotation_InternalKeys = BinarySearchTreeExtensionInternalKeys;
var _ = BinarySearchTreeExtensionInternalKeys;
var BinarySearchTreeExtensionMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinarySearchTreeExtension_Height_Rotation] = true;
    }), function (BinarySearchTreeExtension) {
        BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation = (0, common_1.callMethod)(BinarySearchTreeExtension, _);
        var Static = BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation.static;
        Static = BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinarySearchTreeExtension_Height_Rotation] === true;
        });
        BinarySearchTreeExtension.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        BinarySearchTreeExtension.prototype.newNAryTree = function (value) {
            return this.BinarySearchTree()('newNAryTree')(value);
        };
        BinarySearchTreeExtension.prototype.clone = function () {
            return this.BinarySearchTree()('clone')();
        };
        return BinarySearchTreeExtension;
    });
});
exports.BinarySearchTreeExtension_Height_Rotation_Mixin = BinarySearchTreeExtensionMixin;
var BinarySearchTreeExtensionMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_5.BinaryTreeExtension_Height_Rotation_MixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose((0, impl_6.BinarySearchTreeMixin)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinarySearchTreeExtensionMixin())(_); }))(function (_) { return _; });
});
exports.BinarySearchTreeExtension_Height_Rotation_MixinPlus = BinarySearchTreeExtensionMixinPlus;
var BinarySearchTreeExtension = (function () {
    var BinarySearchTreeExtension;
    BinarySearchTreeExtension = (function () {
        var BinarySearchTreeExtension;
        BinarySearchTreeExtension = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return BinarySearchTreeExtensionMixinPlus()(_); }))(function (_) { return _; });
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return (0, impl_1.NAryTreeMixin)()(_); }))($.applyR(function (_) { return (0, impl_2.BinaryTreeMixin)()(_); }))($.applyR(function (_) {
                    return $.applyL(_)($.applyR(function (_) { return (0, impl_3.BinaryTreeExtension_Height_Mixin)()(_); }))($.applyR(function (_) { return (0, impl_4.BinaryTreeExtension_Rotation_Mixin)()(_); }))($.applyR(function (_) { return (0, impl_5.BinaryTreeExtension_Height_Rotation_Mixin)()(_); }))(function (_) { return _; });
                }))($.applyR(function (_) { return (0, impl_6.BinarySearchTreeMixin)()(_); }))($.applyR(function (_) { return BinarySearchTreeExtensionMixin()(_); }))(function (_) { return _; });
        })();
        var cloneBinarySearchTreeExtension = function () { return BinarySearchTreeExtensionThunk(); };
        cloneBinarySearchTreeExtension = function () {
            var NextBinarySearchTreeExtension = BinarySearchTreeExtensionThunk();
            var callMethod = NextBinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation;
            $.Class.clone(BinarySearchTreeExtension, NextBinarySearchTreeExtension);
            NextBinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation = callMethod;
            return NextBinarySearchTreeExtension;
        };
        BinarySearchTreeExtension.static = BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation.static;
        BinarySearchTreeExtension.static.static = BinarySearchTreeExtension.static;
        BinarySearchTreeExtension.static.ES6 = BinarySearchTreeExtension;
        BinarySearchTreeExtension.static.clone = cloneBinarySearchTreeExtension;
        BinarySearchTreeExtension.static.hof = {};
        $.initializeProperties(BinarySearchTreeExtension.static, BinarySearchTreeExtension);
        return BinarySearchTreeExtension;
    });
    var BinarySearchTreeExtensionThunk = BinarySearchTreeExtension;
    var Static = BinarySearchTreeExtension().static;
    $.initializeProperties(Static, BinarySearchTreeExtension, 'ES6', 'clone', 'is', 'hof');
    return BinarySearchTreeExtension;
})();
exports.BinarySearchTreeExtension_Height_Rotation = BinarySearchTreeExtension;
exports.default = BinarySearchTreeExtension;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinarySearchTreeExtension<T0>()*/)(value);
});
