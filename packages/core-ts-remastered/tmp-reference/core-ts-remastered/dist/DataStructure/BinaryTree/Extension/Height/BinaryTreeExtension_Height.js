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
exports.BinaryTreeExtension_Height_Symbols = exports.BinaryTreeExtension_Height_Mixin = exports.BinaryTreeExtension_Height = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var BinaryTreeExtension_Height_Symbols = {
    BinaryTreeExtension_Height: Symbol('BinaryTreeExtension_Height<TValue>'),
    TValue: Symbol('TValue'),
    height: Symbol('height'),
    updateHeight: Symbol('updateHeight'),
    updateAncestralHeight: Symbol('updateAncestralHeight'),
};
exports.BinaryTreeExtension_Height_Symbols = BinaryTreeExtension_Height_Symbols;
var _ = BinaryTreeExtension_Height_Symbols;
var _0 = BinaryTree_1.BinaryTreeSymbols;
var BinaryTreeExtension_Height_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) { return (U.apply(P.Tuple((0, BinaryTree_1.BinaryTree)()))(function (_a) {
    var BinaryTree = _a[0];
    var height = BinaryTreeExtension_Height_Alias.height;
    var BinaryTreeExtension_Height = new C.Class(function () {
        this[_.BinaryTreeExtension_Height] = true;
        this[_.TValue] = U.placeholder();
        this[_.height] = 0;
    });
    BinaryTreeExtension_Height.prototype.toLabel = function () {
        if (this.isNull()) {
            return 'null';
        }
        return "'".concat(this[_0.value], "'-").concat(this[_.height]);
    };
    BinaryTreeExtension_Height.prototype.setLeft = function (left) {
        new C.Fn(BinaryTree.prototype.setLeft).call(this, left);
        this[_.updateAncestralHeight]();
    };
    BinaryTreeExtension_Height.prototype.setRight = function (right) {
        new C.Fn(BinaryTree.prototype.setRight).call(this, right);
        this[_.updateAncestralHeight]();
    };
    BinaryTreeExtension_Height.prototype.transplant = function (replacer) {
        var replacerOrThis = new C.Fn(BinaryTree.prototype.transplant).call(this, replacer);
        if (replacerOrThis && replacerOrThis !== this) {
            replacerOrThis[_.updateAncestralHeight]();
        }
        this[_.updateAncestralHeight]();
        return replacerOrThis;
    };
    BinaryTreeExtension_Height.prototype[_.updateHeight] = function () {
        this[_.height] = max(height(this[_0.left]), height(this[_0.right])) + 1;
    };
    BinaryTreeExtension_Height.prototype[_.updateAncestralHeight] = function () {
        var pointer = this;
        while (pointer) {
            pointer[_.updateHeight]();
            pointer = pointer[_0.parent];
        }
    };
    return BinaryTreeExtension_Height;
})); }); };
exports.BinaryTreeExtension_Height_Mixin = BinaryTreeExtension_Height_Mixin;
var BinaryTreeExtension_Height = (function () {
    var BinaryTreeExtension_Height;
    BinaryTreeExtension_Height = function () { return (function () {
        var BinaryTreeExtension_Height;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinaryTreeExtension_Height_Alias())(value); };
        BinaryTreeExtension_Height = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with(BinaryTreeExtension_Height_Mixin())
            .Class());
        return BinaryTreeExtension_Height;
    })(); };
    var height;
    height = function (tree) { return tree ? tree[_.height] : -1; };
    return P.Object.assign(BinaryTreeExtension_Height, {
        height: height,
    });
})();
exports.BinaryTreeExtension_Height = BinaryTreeExtension_Height;
var BinaryTreeExtension_Height_Alias = BinaryTreeExtension_Height;
var max = C.StrictWeakOrdering.max(function (a, b) { return a < b; });
