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
exports.BinaryTreeExtension_Duplication_InternalKeys = exports.BinaryTreeExtension_Duplication_MixinPlus = exports.BinaryTreeExtension_Duplication_Mixin = exports.BinaryTreeExtension_Duplication = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/impl");
var impl_3 = require("lib/data-structure/Array/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinaryTreeExtensionInternalKeys = {
    BinaryTreeExtension_Duplication: Symbol(),
    values: Symbol(),
};
exports.BinaryTreeExtension_Duplication_InternalKeys = BinaryTreeExtensionInternalKeys;
var _ = BinaryTreeExtensionInternalKeys;
var BinaryTreeExtensionMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinaryTreeExtension_Duplication] = true;
        this[_.values] = [this.ctorArgs()[0]];
    }), function (BinaryTreeExtension) {
        BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication = (0, common_1.callMethod)(BinaryTreeExtension, _);
        var Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication.static;
        Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinaryTreeExtension_Duplication] === true;
        });
        BinaryTreeExtension.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        BinaryTreeExtension.prototype.newNAryTree = function (value) {
            return this.BinaryTree()('newNAryTree')(value);
        };
        BinaryTreeExtension.prototype.clone = function () {
            return this.BinaryTree()('clone')();
        };
        BinaryTreeExtension.prototype[impl_2.BinaryTree._['swapValue']] = function (other) {
            this.BinaryTree('_static')('swapValue')(other);
            var _a = this, _b = _.values, values = _a[_b];
            this[_.values] = other[_.values];
            other[_.values] = values;
        };
        BinaryTreeExtension.prototype.setValue = function (value) {
            this.BinaryTree()('setValue')(value);
            this[_.values].push(value);
        };
        BinaryTreeExtension.prototype.toLabel = function () {
            if (this.isNull()) {
                return 'null';
            }
            return "[".concat(new impl_3.Array.ES6(this[_.values]).map(function (value) { return "'".concat(value, "'"); }), "]");
        };
        BinaryTreeExtension.prototype.clone = function () {
            var clone;
            clone = $.Y(function (clone) { return function (tree) {
                if (tree && tree[_.values].length != 0) {
                    var values = tree[_.values];
                    var newTree_1 = tree.newNAryTree(values[0]);
                    for (var i = 1, n = values.length; i ^ n; i++) {
                        newTree_1.setValue(values[i]);
                    }
                    newTree_1.setLeft(clone(tree.BinaryTree('_')('left')));
                    newTree_1.setRight(clone(tree.BinaryTree('_')('right')));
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
        BinaryTreeExtension.prototype.localSize = function () {
            return this[_.values].length;
        };
        return BinaryTreeExtension;
    });
});
exports.BinaryTreeExtension_Duplication_Mixin = BinaryTreeExtensionMixin;
var BinaryTreeExtensionMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_2.BinaryTreeMixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinaryTreeExtensionMixin())(_); }))(function (_) { return _; });
});
exports.BinaryTreeExtension_Duplication_MixinPlus = BinaryTreeExtensionMixinPlus;
var BinaryTreeExtension = (function () {
    var BinaryTreeExtension;
    BinaryTreeExtension = (function () {
        var BinaryTreeExtension;
        BinaryTreeExtension = (function () {
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return BinaryTreeExtensionMixinPlus()(_); }))(function (_) { return _; });
            return 0 ||
                $.applyL(impl_1.NAryTree.Super())($.applyR(function (_) { return (0, impl_1.NAryTreeMixin)()(_); }))($.applyR(function (_) { return (0, impl_2.BinaryTreeMixin)()(_); }))($.applyR(function (_) { return BinaryTreeExtensionMixin()(_); }))(function (_) { return _; });
        })();
        var cloneBinaryTreeExtension = function () { return BinaryTreeExtensionThunk(); };
        cloneBinaryTreeExtension = function () {
            var NextBinaryTreeExtension = BinaryTreeExtensionThunk();
            var callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Duplication;
            $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
            NextBinaryTreeExtension.prototype.BinaryTreeExtension_Duplication = callMethod;
            return NextBinaryTreeExtension;
        };
        BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication.static;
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
exports.BinaryTreeExtension_Duplication = BinaryTreeExtension;
exports.default = BinaryTreeExtension;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinaryTreeExtension<T0>()*/)(value);
});
