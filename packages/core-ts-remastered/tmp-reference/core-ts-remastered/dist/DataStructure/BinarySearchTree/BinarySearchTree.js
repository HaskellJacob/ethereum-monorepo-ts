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
exports.BinarySearchTreeSymbols = exports.BinarySearchTreeMixin = exports.BinarySearchTree = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var BinaryTree_1 = require("lib/DataStructure/BinaryTree/BinaryTree");
var Vector_1 = require("lib/DataStructure/Vector");
var BinarySearchTreeSymbols = {
    BinarySearchTree: Symbol('BinarySearchTree<TValue>'),
    TValue: Symbol('TValue'),
};
exports.BinarySearchTreeSymbols = BinarySearchTreeSymbols;
var _ = BinarySearchTreeSymbols;
var _0 = BinaryTree_1.BinaryTreeSymbols;
var BinarySearchTreeMixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) {
    var BinarySearchTree = new C.Class(function () {
        this[_.BinarySearchTree] = true;
        this[_.TValue] = U.placeholder();
    });
    BinarySearchTree.prototype.less = function (a, b) { return a < b; };
    BinarySearchTree.prototype.newBinaryTree = function (value) {
        var tree = new C.Fn(SuperClass.prototype.newBinaryTree).apply(this, [value]);
        tree.less = U.placeholder(this.less);
        return tree;
    };
    BinarySearchTree.prototype.insert = function (value) {
        var _this = this;
        var insert;
        insert = U.define(function (f) { return function (tree, insert) {
            if (insert === void 0) { insert = f(); }
            if (_this.less(value, tree[_0.value])) {
                if (tree[_0.left]) {
                    return insert(tree[_0.left]);
                }
                else {
                    var left = tree.newBinaryTree(value);
                    tree.setLeft(left);
                    return left;
                }
            }
            else if (_this.less(tree[_0.value], value)) {
                if (tree[_0.right]) {
                    return insert(tree[_0.right]);
                }
                else {
                    var right = tree.newBinaryTree(value);
                    tree.setRight(right);
                    return right;
                }
            }
            tree.setValue(value);
            return tree;
        }; });
        insert = function (tree) {
            var insert;
            insert = U.trampoline_(function (insert, tree, cont) {
                if (cont === void 0) { cont = function (insertedTree) { return insertedTree; }; }
                if (_this.less(value, tree[_0.value])) {
                    if (tree[_0.left]) {
                        return insert(tree[_0.left], cont);
                    }
                    else {
                        var left = tree.newBinaryTree(value);
                        tree.setLeft(left);
                        return cont(left);
                    }
                }
                else if (_this.less(tree[_0.value], value)) {
                    if (tree[_0.right]) {
                        return insert(tree[_0.right], cont);
                    }
                    else {
                        var right = tree.newBinaryTree(value);
                        tree.setRight(right);
                        return cont(right);
                    }
                }
                tree.setValue(value);
                return cont(tree);
            });
            return insert(tree);
        };
        return insert(this);
    };
    BinarySearchTree.prototype.find = function (value) {
        var _this = this;
        var find;
        find = U.define(function (f) { return function (tree, find) {
            if (find === void 0) { find = f(); }
            if (_this.less(value, tree[_0.value])) {
                if (tree[_0.left]) {
                    return find(tree[_0.left]);
                }
            }
            else if (_this.less(tree[_0.value], value)) {
                if (tree[_0.right]) {
                    return find(tree[_0.right]);
                }
            }
            else {
                return tree;
            }
            return null;
        }; });
        find = U.trampoline_(function (find, tree) {
            if (_this.less(value, tree[_0.value])) {
                if (tree[_0.left]) {
                    return find(tree[_0.left]);
                }
            }
            else if (_this.less(tree[_0.value], value)) {
                if (tree[_0.right]) {
                    return find(tree[_0.right]);
                }
            }
            else {
                return tree;
            }
            return null;
        });
        return find(this);
    };
    BinarySearchTree.prototype.findClosest = function (value) {
        var _this = this;
        var findClosest;
        findClosest = U.define(function (f) { return function (tree, findClosest) {
            if (findClosest === void 0) { findClosest = f(); }
            if (_this.less(value, tree[_0.value])) {
                if (tree[_0.left]) {
                    return findClosest(tree[_0.left]);
                }
            }
            else if (_this.less(tree[_0.value], value)) {
                if (tree[_0.right]) {
                    return findClosest(tree[_0.right]);
                }
            }
            return tree;
        }; });
        return findClosest(this);
    };
    BinarySearchTree.prototype.min = function () {
        return this.inorderMin();
    };
    BinarySearchTree.prototype.max = function () {
        return this.inorderMax();
    };
    BinarySearchTree.prototype.successor = function () {
        return this.inorderSuccessor();
    };
    BinarySearchTree.prototype.predecessor = function () {
        return this.inorderPredecessor();
    };
    BinarySearchTree.prototype.remove = function (value) {
        var tree = this.find(value);
        if (tree) {
            if (!tree[_0.left]) {
                tree.transplant(tree[_0.right]);
            }
            else if (!tree[_0.right]) {
                tree.transplant(tree[_0.left]);
            }
            else {
                var successor = tree[_0.right].min();
                if (successor[_0.parent] !== tree) {
                    // successor is detached since successor.parent cannot be null
                    successor.transplant(successor[_0.right]);
                    successor.setRight(tree[_0.right]);
                }
                successor.setLeft(tree[_0.left]);
                tree.transplant(successor);
            }
            if (tree[_0.parent]) {
                tree.setLeft(null);
                tree.setRight(null);
            }
            return tree;
        }
        return null;
    };
    BinarySearchTree.prototype.validateBST = function (method) {
        var _this = this;
        if (method === void 0) { method = 'efficient_lowerUpperLimits'; }
        var naiveValidate;
        naiveValidate = function (tree) {
            var validate;
            validate = U.define(function (f) { return function (tree, validate) {
                if (validate === void 0) { validate = f(); }
                if (tree) {
                    if (valid(tree[_0.left], tree[_0.value], true) && valid(tree[_0.right], tree[_0.value], false)) {
                        return validate(tree[_0.left]) && validate(tree[_0.right]);
                    }
                    return false;
                }
                return true;
            }; });
            validate = function (tree) {
                var validate;
                validate = U.trampoline_(function (validate, tree, cont) {
                    if (cont === void 0) { cont = function (isValid) { return isValid; }; }
                    if (tree) {
                        if (valid(tree[_0.left], tree[_0.value], true) && valid(tree[_0.right], tree[_0.value], false)) {
                            return (validate(tree[_0.left], function (leftIsValid) { return (validate(tree[_0.right], function (rightIsValid) { return (cont(leftIsValid && rightIsValid)); })); }));
                        }
                        return cont(false);
                    }
                    return cont(true);
                });
                return validate(tree);
            };
            var valid;
            valid = U.define(function (f) { return function (tree, value, isLessThan, valid) {
                if (valid === void 0) { valid = f(); }
                if (tree) {
                    if (isLessThan) {
                        if (!_this.less(tree[_0.value], value)) {
                            return false;
                        }
                    }
                    else {
                        if (_this.less(tree[_0.value], value)) {
                            return false;
                        }
                    }
                    return valid(tree[_0.left], value, isLessThan) && valid(tree[_0.right], value, isLessThan);
                }
                return true;
            }; });
            valid = function (tree, value, isLessThan) {
                var valid;
                valid = U.trampoline_(function (valid, tree, value, isLessThan, cont) {
                    if (cont === void 0) { cont = function (isValid) { return isValid; }; }
                    if (tree) {
                        if (isLessThan) {
                            if (!_this.less(tree[_0.value], value)) {
                                return cont(false);
                            }
                        }
                        else {
                            if (_this.less(tree[_0.value], value)) {
                                return cont(false);
                            }
                        }
                        return (valid(tree[_0.left], value, isLessThan, function (leftIsValid) { return (valid(tree[_0.right], value, isLessThan, function (rightIsValid) { return (cont(leftIsValid && rightIsValid)); })); }));
                    }
                    return cont(true);
                });
                return valid(tree, value, isLessThan);
            };
            return validate(tree);
        };
        var efficientValidate_lowerUpperLimits;
        efficientValidate_lowerUpperLimits = function (tree) {
            var validate;
            validate = U.define(function (f) { return function (tree, low, high, validate) {
                if (validate === void 0) { validate = f(); }
                if (tree) {
                    if (typeof low !== 'undefined' && !_this.less(low, tree[_0.value])) {
                        return false;
                    }
                    if (typeof high !== 'undefined' && _this.less(high, tree[_0.value])) {
                        return false;
                    }
                    return validate(tree[_0.left], low, tree[_0.value]) && validate(tree[_0.right], tree[_0.value], high);
                }
                return true;
            }; });
            validate = function (tree, low, high) {
                var validate;
                validate = U.trampoline_(function (validate, tree, low, high, cont) {
                    if (cont === void 0) { cont = function (isValid) { return isValid; }; }
                    if (tree) {
                        if (typeof low !== 'undefined' && !_this.less(low, tree[_0.value])) {
                            return cont(false);
                        }
                        if (typeof high !== 'undefined' && _this.less(high, tree[_0.value])) {
                            return cont(false);
                        }
                        return (validate(tree[_0.left], low, tree[_0.value], function (leftIsValid) { return (validate(tree[_0.right], tree[_0.value], high, function (rightIsValid) { return (cont(leftIsValid && rightIsValid)); })); }));
                    }
                    return cont(true);
                });
                return validate(tree, low, high);
            };
            return validate(tree);
            ;
        };
        var efficientValidate_inorderTraverse;
        efficientValidate_inorderTraverse = function (tree) {
            var validate;
            validate = U.define(function (f) { return function (tree, validate) {
                if (validate === void 0) { validate = f(); }
                if (tree) {
                    var prev_1 = null;
                    var isInvalid = (tree.inorderTraverse_(function (tree) {
                        var doBreak = false;
                        if (prev_1) {
                            if (!_this.less(prev_1[_0.value], tree[_0.value])) {
                                doBreak = true;
                            }
                        }
                        prev_1 = tree;
                        return doBreak;
                    }));
                    return !isInvalid;
                }
                return true;
            }; });
            return validate(tree);
        };
        if (method === 'naive')
            return naiveValidate(this);
        if (method === 'efficient_lowerUpperLimits')
            return efficientValidate_lowerUpperLimits(this);
        if (method === 'efficient_inorderTraverse')
            return efficientValidate_inorderTraverse(this);
        return naiveValidate(this);
    };
    BinarySearchTree.prototype.equal = function (another) {
        return this.inorderEqual(another) && this.preorderEqual(another) && this.postorderEqual(another);
    };
    BinarySearchTree.prototype.inorderEqual = function (another) {
        var inorderEqual = (function () { return true; });
        inorderEqual = U.apply(inorderEqual)(function (inorderEqual) { return function (tree0, tree1) {
            var nextInorderEqual;
            nextInorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.inorderMin(); }, function (tree) { return tree.inorderSuccessor(); }, shallowEqual)); };
            return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
        }; });
        inorderEqual = U.apply(inorderEqual)(function (inorderEqual) { return function (tree0, tree1) {
            var nextInorderEqual;
            nextInorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.inorderMax(); }, function (tree) { return tree.inorderPredecessor(); }, shallowEqual)); };
            return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
        }; });
        return inorderEqual(this, another);
    };
    BinarySearchTree.prototype.preorderEqual = function (another) {
        var preorderEqual = (function () { return true; });
        preorderEqual = U.apply(preorderEqual)(function (preorderEqual) { return function (tree0, tree1) {
            var nextPreorderEqual;
            nextPreorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.preorderMin(); }, function (tree) { return tree.preorderSuccessor(); }, shallowEqual)); };
            return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
        }; });
        preorderEqual = U.apply(preorderEqual)(function (preorderEqual) { return function (tree0, tree1) {
            var nextPreorderEqual;
            nextPreorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.preorderMax(); }, function (tree) { return tree.preorderPredecessor(); }, shallowEqual)); };
            return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
        }; });
        return preorderEqual(this, another);
    };
    BinarySearchTree.prototype.postorderEqual = function (another) {
        var postorderEqual = (function () { return true; });
        postorderEqual = U.apply(postorderEqual)(function (postorderEqual) { return function (tree0, tree1) {
            var nextPostorderEqual;
            nextPostorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.postorderMin(); }, function (tree) { return tree.postorderSuccessor(); }, shallowEqual)); };
            return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
        }; });
        postorderEqual = U.apply(postorderEqual)(function (postorderEqual) { return function (tree0, tree1) {
            var nextPostorderEqual;
            nextPostorderEqual = function (tree0, tree1) { return (tree0.compare(tree1, function (tree) { return tree.postorderMax(); }, function (tree) { return tree.postorderPredecessor(); }, shallowEqual)); };
            return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
        }; });
        return postorderEqual(this, another);
    };
    BinarySearchTree.prototype.compare = function (another, begin, next, compare) {
        var deepCompare;
        deepCompare = function (tree0, tree1) {
            var isEqual = true;
            var iterTree0 = begin(tree0);
            var iterTree1 = begin(tree1);
            while (iterTree0 && iterTree1) {
                if (!compare(iterTree0, iterTree1)) {
                    isEqual = false;
                    break;
                }
                iterTree0 = next(iterTree0);
                iterTree1 = next(iterTree1);
            }
            if (isEqual && (iterTree0 || iterTree1)) {
                isEqual = false;
            }
            return isEqual;
        };
        return deepCompare(this, another);
    };
    BinarySearchTree.prototype.shallowEqual = function (another) {
        return shallowEqual(this, another);
    };
    var shallowEqual = (function (tree0, tree1) {
        return (new Vector_1.VectorES6([tree0.less, tree1.less])
            .reduceL(function (isEqual, less) { return (isEqual && (!(less(tree0[_0.value], tree1[_0.value]) || less(tree1[_0.value], tree0[_0.value])))); }, true));
    });
    return BinarySearchTree;
}); };
exports.BinarySearchTreeMixin = BinarySearchTreeMixin;
var BinarySearchTree = (function () {
    var BinarySearchTree;
    BinarySearchTree = function () { return (function () {
        var BinarySearchTree;
        var BinaryTreeBase = BinaryTree_1.BinaryTree.Base();
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinarySearchTreeAlias())(value); };
        BinarySearchTree = (C.mix(BinaryTreeBase)
            .with(NAryTree_1.NAryTreeMixin, (0, BinaryTree_1.BinaryTreeMixin)(), BinarySearchTreeMixin(), Fluent_1.FluentMixin)
            .Class());
        return BinarySearchTree;
    })(); };
    return P.Object.assign(BinarySearchTree, {});
})();
exports.BinarySearchTree = BinarySearchTree;
var BinarySearchTreeAlias = BinarySearchTree;
