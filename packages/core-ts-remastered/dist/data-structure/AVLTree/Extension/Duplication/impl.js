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
exports.AVLTreeExtension_Duplication_InternalKeys = exports.AVLTreeExtension_Duplication_MixinPlus = exports.AVLTreeExtension_Duplication_Mixin = exports.AVLTreeExtension_Duplication = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/Extension/Duplication/impl");
var impl_3 = require("lib/data-structure/AVLTree/impl");
var impl_4 = require("lib/data-structure/Array/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var AVLTreeExtensionInternalKeys = {
    AVLTreeExtension_Duplication: Symbol(),
};
exports.AVLTreeExtension_Duplication_InternalKeys = AVLTreeExtensionInternalKeys;
var _ = AVLTreeExtensionInternalKeys;
var AVLTreeExtensionMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.AVLTreeExtension_Duplication] = true;
    }), function (AVLTreeExtension) {
        AVLTreeExtension.prototype.AVLTreeExtension_Duplication = (0, common_1.callMethod)(AVLTreeExtension, _);
        var Static = AVLTreeExtension.prototype.AVLTreeExtension_Duplication.static;
        Static = AVLTreeExtension.prototype.AVLTreeExtension_Duplication.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.AVLTreeExtension_Duplication] === true;
        });
        AVLTreeExtension.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        AVLTreeExtension.prototype.newNAryTree = function (value) {
            return this.AVLTree()('newNAryTree')(value);
        };
        AVLTreeExtension.prototype.clone = function () {
            return this.BinaryTreeExtension_Duplication()('clone')();
        };
        AVLTreeExtension.prototype.toLabel = function () {
            if (this.isNull()) {
                return 'null';
            }
            return "[".concat(new impl_4.Array.ES6(this.BinaryTreeExtension_Duplication('_')('values')).map(function (value) { return "'".concat(value, "'"); }), "]-").concat(this.BinaryTreeExtension_Height('_')('height'));
        };
        return AVLTreeExtension;
    });
});
exports.AVLTreeExtension_Duplication_Mixin = AVLTreeExtensionMixin;
var AVLTreeExtensionMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_3.AVLTreeMixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose((0, impl_2.BinaryTreeExtension_Duplication_Mixin)())(_); }))($.applyR(function (_) { return $.Mixin.compose(AVLTreeExtensionMixin())(_); }))(function (_) { return _; });
});
exports.AVLTreeExtension_Duplication_MixinPlus = AVLTreeExtensionMixinPlus;
var AVLTreeExtension = (function () {
    var AVLTreeExtension;
    AVLTreeExtension = (function () {
        var AVLTreeExtension;
        AVLTreeExtension = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return AVLTreeExtensionMixinPlus()(_); }))(function (_) { return _; });
        })();
        var cloneAVLTreeExtension = function () { return AVLTreeExtensionThunk(); };
        cloneAVLTreeExtension = function () {
            var NextAVLTreeExtension = AVLTreeExtensionThunk();
            var callMethod = NextAVLTreeExtension.prototype.AVLTreeExtension_Duplication;
            $.Class.clone(AVLTreeExtension, NextAVLTreeExtension);
            NextAVLTreeExtension.prototype.AVLTreeExtension_Duplication = callMethod;
            return NextAVLTreeExtension;
        };
        AVLTreeExtension.static = AVLTreeExtension.prototype.AVLTreeExtension_Duplication.static;
        AVLTreeExtension.static.static = AVLTreeExtension.static;
        AVLTreeExtension.static.ES6 = AVLTreeExtension;
        AVLTreeExtension.static.clone = cloneAVLTreeExtension;
        AVLTreeExtension.static.hof = {};
        $.initializeProperties(AVLTreeExtension.static, AVLTreeExtension);
        return AVLTreeExtension;
    });
    var AVLTreeExtensionThunk = AVLTreeExtension;
    var Static = AVLTreeExtension().static;
    $.initializeProperties(Static, AVLTreeExtension, 'ES6', 'clone', 'is', 'hof');
    return AVLTreeExtension;
})();
exports.AVLTreeExtension_Duplication = AVLTreeExtension;
exports.default = AVLTreeExtension;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || AVLTreeExtension<T0>()*/)(value);
});
