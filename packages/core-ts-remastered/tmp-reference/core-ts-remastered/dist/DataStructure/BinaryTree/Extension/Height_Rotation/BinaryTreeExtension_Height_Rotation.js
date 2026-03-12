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
exports.BinaryTreeExtension_Height_Rotation_Symbols = exports.BinaryTreeExtension_Height_Rotation_Mixin = exports.BinaryTreeExtension_Height_Rotation = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var BinaryTreeExtension_Height_1 = require("lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height");
var BinaryTreeExtension_Rotation_1 = require("lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation");
var BinaryTreeExtension_Height_Rotation_Symbols = {
    BinaryTreeExtension_Height_Rotation: Symbol('BinaryTreeExtension_Height_Rotation<TValue>'),
    TValue: Symbol('TValue'),
};
exports.BinaryTreeExtension_Height_Rotation_Symbols = BinaryTreeExtension_Height_Rotation_Symbols;
var _ = BinaryTreeExtension_Height_Rotation_Symbols;
var _0 = BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Symbols;
var _1 = BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Symbols;
var _2 = BinaryTree_1.BinaryTreeSymbols;
var BinaryTreeExtension_Height_Rotation_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) { return (U.apply(P.Tuple((0, BinaryTree_1.BinaryTree)(), (0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height)(), (0, BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation)(), BinaryTreeExtension_Height_1.BinaryTreeExtension_Height.height))(function (_a) {
    var BinaryTree = _a[0], BinaryTreeExtension_Height = _a[1], BinaryTreeExtension_Rotation = _a[2], height = _a[3];
    var BinaryTreeExtension_Height_Rotation = new C.Class(function () {
        this[_.BinaryTreeExtension_Height_Rotation] = true;
        this[_.TValue] = U.placeholder();
    });
    BinaryTreeExtension_Height_Rotation.prototype.rotateRight = function () {
        var _a = new C.Fn(BinaryTreeExtension_Rotation.prototype[_1.rotateRight]).apply(this, []), x = _a[0], y = _a[1], p = _a[2];
        return (U.apply({
            x: x,
            y: y,
            p: p,
        })(function (_a) {
            var x = _a.x, y = _a.y, p = _a.p;
            x[_0.updateHeight]();
            y[_0.updateHeight]();
            if (p && height(p) ^ (max(height(p[_2.left]), height(p[_2.right])) + 1)) {
                p[_0.updateAncestralHeight]();
            }
            return y;
        }));
    };
    BinaryTreeExtension_Height_Rotation.prototype.rotateLeft = function () {
        var _a = new C.Fn(BinaryTreeExtension_Rotation.prototype[_1.rotateLeft]).apply(this, []), x = _a[0], y = _a[1], p = _a[2];
        return (U.apply({
            x: x,
            y: y,
            p: p,
        })(function (_a) {
            var x = _a.x, y = _a.y, p = _a.p;
            x[_0.updateHeight]();
            y[_0.updateHeight]();
            if (p && height(p) ^ (max(height(p[_2.left]), height(p[_2.right])) + 1)) {
                p[_0.updateAncestralHeight]();
            }
            return y;
        }));
    };
    return BinaryTreeExtension_Height_Rotation;
})); }); };
exports.BinaryTreeExtension_Height_Rotation_Mixin = BinaryTreeExtension_Height_Rotation_Mixin;
var BinaryTreeExtension_Height_Rotation = (function () {
    var BinaryTreeExtension_Height_Rotation;
    BinaryTreeExtension_Height_Rotation = function () { return (function () {
        var BinaryTreeExtension_Height_Rotation;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinaryTreeExtension_Height_Rotation_Alias())(value); };
        BinaryTreeExtension_Height_Rotation = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with((0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Mixin)(), (0, BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Mixin)())
            .with(BinaryTreeExtension_Height_Rotation_Mixin())
            .Class());
        return BinaryTreeExtension_Height_Rotation;
    })(); };
    return P.Object.assign(BinaryTreeExtension_Height_Rotation, {});
})();
exports.BinaryTreeExtension_Height_Rotation = BinaryTreeExtension_Height_Rotation;
var BinaryTreeExtension_Height_Rotation_Alias = BinaryTreeExtension_Height_Rotation;
var max = C.StrictWeakOrdering.max(function (a, b) { return a < b; });
