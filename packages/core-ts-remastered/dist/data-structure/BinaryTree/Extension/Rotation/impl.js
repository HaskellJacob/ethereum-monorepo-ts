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
exports.BinaryTreeExtension_Rotation_InternalKeys = exports.BinaryTreeExtension_Rotation_MixinPlus = exports.BinaryTreeExtension_Rotation_Mixin = exports.BinaryTreeExtension_Rotation = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/BinaryTree/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var BinaryTreeExtensionInternalKeys = {
    BinaryTreeExtension_Rotation: Symbol(),
    rotateLeft: Symbol(),
    rotateRight: Symbol(),
};
exports.BinaryTreeExtension_Rotation_InternalKeys = BinaryTreeExtensionInternalKeys;
var _ = BinaryTreeExtensionInternalKeys;
var BinaryTreeExtensionMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.BinaryTreeExtension_Rotation] = true;
    }), function (BinaryTreeExtension) {
        BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation = (0, common_1.callMethod)(BinaryTreeExtension, _);
        var Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation.static;
        Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.BinaryTreeExtension_Rotation] === true;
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
        BinaryTreeExtension.prototype[_.rotateRight] = function () {
            var rotateRight;
            rotateRight = function (x) {
                var y = x.BinaryTree('_')('left');
                if (y) {
                    var z = y.BinaryTree('_')('right');
                    var p = x.BinaryTree('_')('parent');
                    //let k = x.BinaryTree()('transplant')(y);
                    var k = x.BinaryTree('_')('transplant')(y);
                    if (k !== x && k === y) {
                    }
                    else { // x was root
                        var s = $.swap()({ x: x, y: y }), _1 = (x = s.x, y = s.y);
                    }
                    y.BinaryTree()('setRight')(x);
                    x.BinaryTree()('setLeft')(z);
                    return [x, y, p];
                }
                throw new Error("Right rotation is not possible at root for label=".concat(x.toLabel(), "."));
            };
            return rotateRight(this);
        };
        BinaryTreeExtension.prototype[_.rotateLeft] = function () {
            var rotateLeft;
            rotateLeft = function (x) {
                var y = x.BinaryTree('_')('right');
                if (y) {
                    var z = y.BinaryTree('_')('left');
                    var p = x.BinaryTree('_')('parent');
                    //let k = x.BinaryTree()('transplant')(y);
                    var k = x.BinaryTree('_')('transplant')(y);
                    if (k !== x && k === y) {
                    }
                    else { // x was root
                        var s = $.swap()({ x: x, y: y }), _2 = (x = s.x, y = s.y);
                    }
                    y.BinaryTree()('setLeft')(x);
                    x.BinaryTree()('setRight')(z);
                    return [x, y, p];
                }
                throw new Error("Left rotation is not possible at root for label=".concat(x.toLabel(), "."));
            };
            return rotateLeft(this);
        };
        BinaryTreeExtension.prototype.rotateRight = function () {
            return 0 ||
                this.BinaryTreeExtension_Rotation('_')('rotateRight')()[1];
        };
        BinaryTreeExtension.prototype.rotateLeft = function () {
            return 0 ||
                this.BinaryTreeExtension_Rotation('_')('rotateLeft')()[1];
        };
        return BinaryTreeExtension;
    });
});
exports.BinaryTreeExtension_Rotation_Mixin = BinaryTreeExtensionMixin;
var BinaryTreeExtensionMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_2.BinaryTreeMixinPlus)())(_); }))($.applyR(function (_) { return $.Mixin.compose(BinaryTreeExtensionMixin())(_); }))(function (_) { return _; });
});
exports.BinaryTreeExtension_Rotation_MixinPlus = BinaryTreeExtensionMixinPlus;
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
            var callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Rotation;
            $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
            NextBinaryTreeExtension.prototype.BinaryTreeExtension_Rotation = callMethod;
            return NextBinaryTreeExtension;
        };
        BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation.static;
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
exports.BinaryTreeExtension_Rotation = BinaryTreeExtension;
exports.default = BinaryTreeExtension;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || BinaryTreeExtension<T0>()*/)(value);
});
