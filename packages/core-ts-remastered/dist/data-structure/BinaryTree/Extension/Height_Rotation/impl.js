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
exports.BinaryTreeExtension_Height_Rotation_InternalKeys = exports.BinaryTreeExtension_Height_Rotation_MixinPlus = exports.BinaryTreeExtension_Height_Rotation_Mixin = exports.BinaryTreeExtension_Height_Rotation = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/impl");
var impl_3 = require("lib/data-structure/BinaryTree/Extension/Height/impl");
var impl_4 = require("lib/data-structure/BinaryTree/Extension/Rotation/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinaryTreeExtensionInternalKeys = {
    BinaryTreeExtension_Height_Rotation: Symbol(),
};
exports.BinaryTreeExtension_Height_Rotation_InternalKeys = BinaryTreeExtensionInternalKeys;
var _ = BinaryTreeExtensionInternalKeys;
var BinaryTreeExtensionMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinaryTreeExtension_Height_Rotation] = true;
    }), function (BinaryTreeExtension) {
        BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation = (0, common_1.callMethod)(BinaryTreeExtension, _);
        var Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation.static;
        Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinaryTreeExtension_Height_Rotation] === true;
        });
        var height = impl_3.BinaryTreeExtension_Height.height;
        BinaryTreeExtension.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        BinaryTreeExtension.prototype.newNAryTree = function (value) {
            return this.BinaryTree()('newNAryTree')(value);
        };
        BinaryTreeExtension.prototype.clone = function () {
            return this.BinaryTree()('clone')();
        };
        BinaryTreeExtension.prototype.rotateRight = function () {
            var _a = this.BinaryTreeExtension_Rotation('_')('rotateRight')(), x = _a[0], y = _a[1], p = _a[2];
            x.BinaryTreeExtension_Height('_')('updateHeight')();
            y.BinaryTreeExtension_Height('_')('updateHeight')();
            if (p && height(p) ^ (max(height(p.BinaryTree('_')('left')), height(p.BinaryTree('_')('right'))) + 1)) {
                p.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
            }
            return y;
        };
        BinaryTreeExtension.prototype.rotateLeft = function () {
            var _a = this.BinaryTreeExtension_Rotation('_')('rotateLeft')(), x = _a[0], y = _a[1], p = _a[2];
            x.BinaryTreeExtension_Height('_')('updateHeight')();
            y.BinaryTreeExtension_Height('_')('updateHeight')();
            if (p && height(p) ^ (max(height(p.BinaryTree('_')('left')), height(p.BinaryTree('_')('right'))) + 1)) {
                p.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
            }
            return y;
        };
        return BinaryTreeExtension;
    });
});
exports.BinaryTreeExtension_Height_Rotation_Mixin = BinaryTreeExtensionMixin;
var BinaryTreeExtensionMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_2.BinaryTreeMixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose((0, impl_3.BinaryTreeExtension_Height_Mixin)())(_); }))($.applyR(function (_) { return $.Mixin.compose((0, impl_4.BinaryTreeExtension_Rotation_Mixin)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinaryTreeExtensionMixin())(_); }))(function (_) { return _; });
});
exports.BinaryTreeExtension_Height_Rotation_MixinPlus = BinaryTreeExtensionMixinPlus;
var BinaryTreeExtension = (function () {
    var BinaryTreeExtension;
    BinaryTreeExtension = (function () {
        var BinaryTreeExtension;
        BinaryTreeExtension = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return BinaryTreeExtensionMixinPlus()(_); }))(function (_) { return _; });
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return (0, impl_1.NAryTreeMixin)()(_); }))($.applyR(function (_) { return (0, impl_2.BinaryTreeMixin)()(_); }))($.applyR(function (_) { return (0, impl_3.BinaryTreeExtension_Height_Mixin)()(_); }))($.applyR(function (_) { return (0, impl_4.BinaryTreeExtension_Rotation_Mixin)()(_); }))($.applyR(function (_) { return BinaryTreeExtensionMixin()(_); }))(function (_) { return _; });
        })();
        var cloneBinaryTreeExtension = function () { return BinaryTreeExtensionThunk(); };
        cloneBinaryTreeExtension = function () {
            var NextBinaryTreeExtension = BinaryTreeExtensionThunk();
            var callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation;
            $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
            NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation = callMethod;
            return NextBinaryTreeExtension;
        };
        BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation.static;
        BinaryTreeExtension.static.static = BinaryTreeExtension.static;
        BinaryTreeExtension.static.ES6 = BinaryTreeExtension;
        BinaryTreeExtension.static.clone = cloneBinaryTreeExtension;
        BinaryTreeExtension.static.hof = {};
        $.initializeProperties(BinaryTreeExtension.static, BinaryTreeExtension);
        return BinaryTreeExtension;
    });
    var BinaryTreeExtensionThunk = BinaryTreeExtension;
    var Static = BinaryTreeExtension().static;
    $.initializeProperties(Static, BinaryTreeExtension, 'ES6', 'clone', 'is', 'hof');
    return BinaryTreeExtension;
})();
exports.BinaryTreeExtension_Height_Rotation = BinaryTreeExtension;
exports.default = BinaryTreeExtension;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinaryTreeExtension<T0>()*/)(value);
});
