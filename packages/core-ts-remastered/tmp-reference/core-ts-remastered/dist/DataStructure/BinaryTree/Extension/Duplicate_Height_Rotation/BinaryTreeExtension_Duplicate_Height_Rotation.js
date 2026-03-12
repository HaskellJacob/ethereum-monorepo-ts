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
exports.BinaryTreeExtension_Duplicate_Height_Rotation_Symbols = exports.BinaryTreeExtension_Duplicate_Height_Rotation_Mixin = exports.BinaryTreeExtension_Duplicate_Height_Rotation = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var BinaryTreeExtension_Duplicate_1 = require("lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate");
var BinaryTreeExtension_Height_Rotation_1 = require("lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation");
var BinaryTreeExtension_Height_1 = require("lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height");
var BinaryTreeExtension_Rotation_1 = require("lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation");
var BinaryTreeExtension_Duplicate_Height_Rotation_Symbols = {
    BinaryTreeExtension_Duplicate_Height_Rotation: Symbol('BinaryTreeExtension_Duplicate_Height_Rotation<TValue>'),
    TValue: Symbol('TValue'),
};
exports.BinaryTreeExtension_Duplicate_Height_Rotation_Symbols = BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
var _ = BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
var _0 = BinaryTreeExtension_Duplicate_1.BinaryTreeExtension_Duplicate_Symbols;
var _1 = BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Symbols;
var _2 = BinaryTree_1.BinaryTreeSymbols;
var _3 = BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Symbols;
var BinaryTreeExtension_Duplicate_Height_Rotation_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) { return (U.apply(P.Tuple((0, BinaryTree_1.BinaryTree)(), (0, BinaryTreeExtension_Duplicate_1.BinaryTreeExtension_Duplicate)(), (0, BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation)()))(function (_a) {
    var BinaryTree = _a[0], BinaryTreeExtension_Duplicate = _a[1], BinaryTreeExtension_Height_Rotation = _a[2];
    var BinaryTreeExtension_Duplicate_Height_Rotation = new C.Class(function () {
        this[_.BinaryTreeExtension_Duplicate_Height_Rotation] = true;
        this[_.TValue] = U.placeholder();
    });
    BinaryTreeExtension_Duplicate_Height_Rotation.prototype.toLabel = function () {
        if (this.isNull()) {
            return 'null';
        }
        return "[".concat(this[_0.values].map(function (value) { return "'".concat(value, "'"); }), "]-").concat(this[_3.height]);
    };
    return BinaryTreeExtension_Duplicate_Height_Rotation;
})); }); };
exports.BinaryTreeExtension_Duplicate_Height_Rotation_Mixin = BinaryTreeExtension_Duplicate_Height_Rotation_Mixin;
var BinaryTreeExtension_Duplicate_Height_Rotation = (function () {
    var BinaryTreeExtension_Duplicate_Height_Rotation;
    BinaryTreeExtension_Duplicate_Height_Rotation = function () { return (function () {
        var BinaryTreeExtension_Duplicate_Height_Rotation;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinaryTreeExtension_Duplicate_Height_Rotation_Alias())(value); };
        BinaryTreeExtension_Duplicate_Height_Rotation = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with((0, BinaryTreeExtension_Duplicate_1.BinaryTreeExtension_Duplicate_Mixin)(), (0, BinaryTreeExtension_Height_1.BinaryTreeExtension_Height_Mixin)(), (0, BinaryTreeExtension_Rotation_1.BinaryTreeExtension_Rotation_Mixin)())
            .with((0, BinaryTreeExtension_Height_Rotation_1.BinaryTreeExtension_Height_Rotation_Mixin)())
            .with(BinaryTreeExtension_Duplicate_Height_Rotation_Mixin())
            .Class());
        return BinaryTreeExtension_Duplicate_Height_Rotation;
    })(); };
    return P.Object.assign(BinaryTreeExtension_Duplicate_Height_Rotation, {});
})();
exports.BinaryTreeExtension_Duplicate_Height_Rotation = BinaryTreeExtension_Duplicate_Height_Rotation;
var BinaryTreeExtension_Duplicate_Height_Rotation_Alias = BinaryTreeExtension_Duplicate_Height_Rotation;
var max = C.StrictWeakOrdering.max(function (a, b) { return a < b; });
