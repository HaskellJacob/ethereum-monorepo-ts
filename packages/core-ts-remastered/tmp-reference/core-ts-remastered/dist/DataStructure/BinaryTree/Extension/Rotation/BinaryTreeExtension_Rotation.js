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
exports.BinaryTreeExtension_Rotation_Symbols = exports.BinaryTreeExtension_Rotation_Mixin = exports.BinaryTreeExtension_Rotation = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var BinaryTreeExtension_Rotation_Symbols = {
    BinaryTreeExtension_Rotation: Symbol('BinaryTreeExtension_Rotation<TValue>'),
    TValue: Symbol('TValue'),
    rotateLeft: Symbol('rotateLeft'),
    rotateRight: Symbol('rotateRight'),
};
exports.BinaryTreeExtension_Rotation_Symbols = BinaryTreeExtension_Rotation_Symbols;
var _ = BinaryTreeExtension_Rotation_Symbols;
var _0 = BinaryTree_1.BinaryTreeSymbols;
var BinaryTreeExtension_Rotation_Mixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) { return (U.apply(P.Tuple((0, BinaryTree_1.BinaryTree)()))(function (_a) {
    var BinaryTree = _a[0];
    var BinaryTreeExtension_Rotation = new C.Class(function () {
        this[_.BinaryTreeExtension_Rotation] = true;
        this[_.TValue] = U.placeholder();
    });
    BinaryTreeExtension_Rotation.prototype[_.rotateRight] = function () {
        var rotateRight;
        rotateRight = function (x) {
            var y = x[_0.left];
            if (y) {
                var z = y[_0.right];
                var p = x[_0.parent];
                var k = new C.Fn(BinaryTree.prototype.transplant).apply(x, [y]);
                if (k !== x && k === y) {
                }
                else {
                    var s = U.swap()({ x: x, y: y }), _1 = (x = s.x, y = s.y);
                }
                new C.Fn(BinaryTree.prototype.setRight).apply(y, [x]);
                new C.Fn(BinaryTree.prototype.setLeft).apply(x, [z]);
                return [x, y, p];
            }
            throw new Error("Right rotation is not possible at root for label=".concat(x.toLabel(), "."));
        };
        return rotateRight(this);
    };
    BinaryTreeExtension_Rotation.prototype[_.rotateLeft] = function () {
        var rotateLeft;
        rotateLeft = function (x) {
            var y = x[_0.right];
            if (y) {
                var z = y[_0.left];
                var p = x[_0.parent];
                var k = new C.Fn(BinaryTree.prototype.transplant).apply(x, [y]);
                if (k !== x && k === y) {
                }
                else {
                    var s = U.swap()({ x: x, y: y }), _2 = (x = s.x, y = s.y);
                }
                new C.Fn(BinaryTree.prototype.setLeft).apply(y, [x]);
                new C.Fn(BinaryTree.prototype.setRight).apply(x, [z]);
                return [x, y, p];
            }
            throw new Error("Left rotation is not possible at root for label=".concat(x.toLabel(), "."));
        };
        return rotateLeft(this);
    };
    BinaryTreeExtension_Rotation.prototype.rotateRight = function () {
        return this[_.rotateRight]()[1];
    };
    BinaryTreeExtension_Rotation.prototype.rotateLeft = function () {
        return this[_.rotateLeft]()[1];
    };
    return BinaryTreeExtension_Rotation;
})); }); };
exports.BinaryTreeExtension_Rotation_Mixin = BinaryTreeExtension_Rotation_Mixin;
var BinaryTreeExtension_Rotation = (function () {
    var BinaryTreeExtension_Rotation;
    BinaryTreeExtension_Rotation = function () { return (function () {
        var BinaryTreeExtension_Rotation;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinaryTreeExtension_Rotation_Alias())(value); };
        BinaryTreeExtension_Rotation = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), Fluent_1.FluentMixin)
            .with(BinaryTreeExtension_Rotation_Mixin())
            .Class());
        return BinaryTreeExtension_Rotation;
    })(); };
    return P.Object.assign(BinaryTreeExtension_Rotation, {});
})();
exports.BinaryTreeExtension_Rotation = BinaryTreeExtension_Rotation;
var BinaryTreeExtension_Rotation_Alias = BinaryTreeExtension_Rotation;
