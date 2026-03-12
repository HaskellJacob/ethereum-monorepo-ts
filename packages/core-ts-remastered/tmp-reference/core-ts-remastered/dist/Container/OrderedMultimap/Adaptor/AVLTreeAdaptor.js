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
exports.AVLTreeAdaptorSymbols = exports.AVLTreeAdaptor = void 0;
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var D = __importStar(require("lib/DataStructure"));
var OrderedMultimap_1 = require("../OrderedMultimap");
var AVLTreeAdaptorSymbols = {
    AVLTreeAdaptor: Symbol('AVLTreeAdaptor<TKey,TValue>'),
    tree: Symbol('tree'),
    size: Symbol('size'),
};
exports.AVLTreeAdaptorSymbols = AVLTreeAdaptorSymbols;
var _ = AVLTreeAdaptorSymbols;
var AVLTreeAdaptor;
exports.AVLTreeAdaptor = AVLTreeAdaptor;
exports.AVLTreeAdaptor = AVLTreeAdaptor = function () {
    var _0 = OrderedMultimap_1.OrderedMultimapSymbols;
    var AVLTreeAdaptor = new C.Class(function () {
        this[_.AVLTreeAdaptor] = this[_0.OrderedMultimapAdaptor] = true;
        this[_.tree] = null;
        this[_.size] = 0;
    });
    var AVLTree = D.AVLTreeExtension_Duplicate();
    var newAVLTree;
    newAVLTree = function (key, value) {
        var tree = new AVLTree([key, value]);
        return tree;
    };
    AVLTreeAdaptor.prototype.less = function (a, b) { return a < b; };
    AVLTreeAdaptor.prototype.equal = function (a, b) {
        return !this.less(a, b) && !this.less(b, a);
    };
    AVLTreeAdaptor.prototype.put = function (key, value) {
        var _this = this;
        var tree = this[_.tree];
        if (tree) {
            tree.insert([key, value]);
            this[_.size]++;
        }
        else {
            this[_.tree] = tree = newAVLTree(key, value);
            tree.less = function (a, b) { return _this.less(a[0], b[0]); };
            this[_.size] = 1;
        }
    };
    AVLTreeAdaptor.prototype.get = function (key) {
        var tree = this[_.tree];
        if (!tree) {
            throw new Error('No key exists yet.');
        }
        var targetTree = tree.find([key, U.placeholder()]);
        if (!targetTree) {
            throw new Error("No key is found for key=".concat(key, "."));
        }
        return targetTree.BinaryTreeExtension_Duplicate('values').map(function (_) { return _[1]; }).Vector('array');
    };
    AVLTreeAdaptor.prototype.delete = function (key) {
        var tree = this[_.tree];
        if (!tree) {
            return [];
        }
        else {
            var targetTree = null;
            targetTree = U.tryCatch(function () { return tree.remove([key, U.placeholder()]); }, function (removedTree) { return removedTree; }, function () { return tree.find([key, U.placeholder()]); });
            if (targetTree) {
                if ((this[_.size] -= targetTree.BinaryTreeExtension_Duplicate('values').length) == 0) {
                    this[_.tree] = null;
                }
                return targetTree.BinaryTreeExtension_Duplicate('values').map(function (_) { return _[1]; }).Vector('array');
            }
            else {
                return [];
            }
        }
    };
    AVLTreeAdaptor.prototype.size = function () {
        return this[_.size];
    };
    AVLTreeAdaptor.prototype.forEach = function (callback) {
        var tree = this[_.tree];
        if (tree) {
            tree.inorderTraverse(function (tree) {
                var key = tree.BinaryTree('value')[0];
                var values = tree.BinaryTreeExtension_Duplicate('values').map(function (_) { return _[1]; });
                values.forEach(function (value) { return callback(key, value); });
            });
        }
    };
    return AVLTreeAdaptor;
};
