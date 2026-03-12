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
exports.BinaryTreeExtension_Height_InternalKeys = exports.BinaryTreeExtension_Height_MixinPlus = exports.BinaryTreeExtension_Height_Mixin = exports.BinaryTreeExtension_Height = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinaryTreeExtensionInternalKeys = {
    BinaryTreeExtension_Height: Symbol(),
    height: Symbol(),
    updateHeight: Symbol(),
    updateAncestralHeight: Symbol(),
};
exports.BinaryTreeExtension_Height_InternalKeys = BinaryTreeExtensionInternalKeys;
var _ = BinaryTreeExtensionInternalKeys;
var BinaryTreeExtensionMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinaryTreeExtension_Height] = true;
        this[_.height] = 0;
    }), function (BinaryTreeExtension) {
        BinaryTreeExtension.prototype.BinaryTreeExtension_Height = (0, common_1.callMethod)(BinaryTreeExtension, _);
        var Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height.static;
        Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinaryTreeExtension_Height] === true;
        });
        Static.height = function (tree) { return tree ? tree[_.height] : -1; };
        var height = Static.height;
        BinaryTreeExtension.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        BinaryTreeExtension.prototype.newNAryTree = function (value) {
            return this.BinaryTree()('newNAryTree')(value);
        };
        BinaryTreeExtension.prototype.clone = function () {
            return this.BinaryTree()('clone')();
        };
        BinaryTreeExtension.prototype.toLabel = function () {
            if (this.isNull()) {
                return 'null';
            }
            return "'".concat(this.BinaryTree('_')('value'), "'-").concat(this[_.height]);
        };
        BinaryTreeExtension.prototype.setLeft = function (left) {
            this.BinaryTree()('setLeft')(left);
            this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
        };
        BinaryTreeExtension.prototype.setRight = function (right) {
            this.BinaryTree()('setRight')(right);
            this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
        };
        BinaryTreeExtension.prototype.transplant = function (replacer) {
            var replacerOrThis = this.BinaryTree()('transplant')(replacer);
            if (replacerOrThis && replacerOrThis !== this) {
                this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
                replacerOrThis.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
            }
            this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
            return replacerOrThis;
        };
        BinaryTreeExtension.prototype[_.updateHeight] = function () {
            this[_.height] = max(height(this.BinaryTree('_')('left')), height(this.BinaryTree('_')('right'))) + 1;
        };
        // temporary solution to infinite parent that should not occur if implemented correctly
        BinaryTreeExtension.prototype[_.updateAncestralHeight] = function () {
            var pointer = this;
            var prev = null;
            while (pointer && pointer !== prev) {
                pointer[_.updateHeight]();
                pointer = (prev = pointer).BinaryTree('_')('parent');
            }
        };
        BinaryTreeExtension.prototype[_.updateAncestralHeight] = function () {
            var pointer = this;
            while (pointer) {
                //console.log(pointer.toLabel());
                pointer[_.updateHeight]();
                pointer = pointer.BinaryTree('_')('parent');
            }
        };
        BinaryTreeExtension.prototype.maxHeightDiff = function () {
            var maxHeightDiff = function (tree) {
                var computeMaxHeightDiff = (function () {
                    var maxTree = tree;
                    var maxHeightDiff = -1;
                    return 0 ||
                        (function (current) { return (current ?
                            maxHeightDiff < current[1] ?
                                [maxTree = current[0], maxHeightDiff = current[1]] :
                                [maxTree, maxHeightDiff] :
                            [maxTree, maxHeightDiff]); });
                })();
                tree.postorderTraverse(function (tree) {
                    var heightDiff = height(tree.BinaryTree('_')('left')) - height(tree.BinaryTree('_')('right'));
                    heightDiff = $.T.Number.abs(heightDiff);
                    computeMaxHeightDiff([tree, heightDiff]);
                });
                return computeMaxHeightDiff();
            };
            return maxHeightDiff(this);
        };
        return BinaryTreeExtension;
    });
});
exports.BinaryTreeExtension_Height_Mixin = BinaryTreeExtensionMixin;
var BinaryTreeExtensionMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_2.BinaryTreeMixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinaryTreeExtensionMixin())(_); }))(function (_) { return _; });
});
exports.BinaryTreeExtension_Height_MixinPlus = BinaryTreeExtensionMixinPlus;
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
            var callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height;
            $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
            NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height = callMethod;
            return NextBinaryTreeExtension;
        };
        BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height.static;
        BinaryTreeExtension.static.static = BinaryTreeExtension.static;
        BinaryTreeExtension.static.ES6 = BinaryTreeExtension;
        BinaryTreeExtension.static.clone = cloneBinaryTreeExtension;
        BinaryTreeExtension.static.hof = {};
        $.initializeProperties(BinaryTreeExtension.static, BinaryTreeExtension);
        return BinaryTreeExtension;
    });
    var BinaryTreeExtensionThunk = BinaryTreeExtension;
    var Static = BinaryTreeExtension().static;
    $.initializeProperties(Static, BinaryTreeExtension, 'ES6', 'clone', 'is', 'hof', 'height');
    return BinaryTreeExtension;
})();
exports.BinaryTreeExtension_Height = BinaryTreeExtension;
exports.default = BinaryTreeExtension;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinaryTreeExtension<T0>()*/)(value);
});
