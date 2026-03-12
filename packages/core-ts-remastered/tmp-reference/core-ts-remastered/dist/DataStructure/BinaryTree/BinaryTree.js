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
exports.BinaryTreeSymbols = exports.BinaryTreeMixin = exports.BinaryTree = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var NAryTree_1 = require("lib/DataStructure/NAryTree");
var Vector_1 = require("lib/DataStructure/Vector");
var BinaryTreeSymbols = {
    BinaryTree: Symbol('BinaryTree<TValue>'),
    TValue: Symbol('TValue'),
    parent: Symbol('parent'),
    left: Symbol('left'),
    right: Symbol('right'),
    value: Symbol('value'),
};
exports.BinaryTreeSymbols = BinaryTreeSymbols;
var _ = BinaryTreeSymbols;
var BinaryTreeMixin = function () { return new C.Mixin(function (SuperClass, enhanceThis) {
    var BinaryTree = new C.Class(function () {
        this[_.BinaryTree] = true;
        this[_.TValue] = U.placeholder();
        this[_.parent] = this[_.left] = this[_.right] = null;
    });
    BinaryTree.prototype.BinaryTree = function (name) {
        return this[_[name]];
    };
    BinaryTree.prototype.setValue = function (value) {
        this[_.value] = value;
    };
    BinaryTree.prototype.setLeft = function (left) {
        this[_.left] = left;
        if (left) {
            left[_.parent] = this;
        }
    };
    BinaryTree.prototype.setRight = function (right) {
        this[_.right] = right;
        if (right) {
            right[_.parent] = this;
        }
    };
    BinaryTree.prototype.isNull = function () {
        return this === enhanceThis(this).nullBinaryTree();
    };
    // backup
    BinaryTree.prototype.transplant = function (replacer) {
        var parent = this[_.parent];
        if (!parent) {
            return this;
        }
        if (parent[_.left] === this) {
            new C.Fn(BinaryTree.prototype.setLeft).apply(parent, [replacer]);
        }
        else if (parent[_.right] === this) {
            new C.Fn(BinaryTree.prototype.setRight).apply(parent, [replacer]);
        }
        this[_.parent] = null;
        return replacer;
    };
    BinaryTree.prototype.transplant = function (replacer) {
        var parent = this[_.parent];
        if (parent) {
            if (parent[_.left] === this) {
                new C.Fn(BinaryTree.prototype.setLeft).apply(parent, [replacer]);
            }
            else if (parent[_.right] === this) {
                new C.Fn(BinaryTree.prototype.setRight).apply(parent, [replacer]);
            }
            this[_.parent] = null;
            return replacer;
        }
        else if (replacer) {
            var _a = this, _b = _.left, left = _a[_b], _c = _.right, right = _a[_c], _d = _.value, value = _a[_d];
            this[_.value] = replacer[_.value];
            new C.Fn(BinaryTree.prototype.setLeft).apply(this, [replacer[_.left]]);
            new C.Fn(BinaryTree.prototype.setRight).apply(this, [replacer[_.right]]);
            replacer[_.parent] = null;
            replacer[_.value] = value;
            new C.Fn(BinaryTree.prototype.setLeft).apply(replacer, [left]);
            new C.Fn(BinaryTree.prototype.setRight).apply(replacer, [right]);
            return this;
        }
        throw new Error("BinaryTree.prototype.transplant is not possible for replacer=null and this.parent=null.");
    };
    BinaryTree.prototype.isRoot = function () {
        return !this[_.parent];
    };
    BinaryTree.prototype.isLeaf = function () {
        return !this[_.left] && !this[_.right];
    };
    BinaryTree.prototype.toLabel = function () {
        if (this.isNull()) {
            return 'null';
        }
        return "'".concat(this[_.value], "'");
    };
    BinaryTree.prototype.closestAscendant = function () {
        return this[_.parent];
    };
    BinaryTree.prototype.closestDescendants = function () {
        var children = new Vector_1.VectorES6();
        if (!this.isNull()) {
            children.push(this[_.left] || enhanceThis(this).nullBinaryTree());
            children.push(this[_.right] || enhanceThis(this).nullBinaryTree());
        }
        return children;
    };
    BinaryTree.prototype.clone = function () {
        var clone;
        clone = U.define(function (f) { return function (tree, clone) {
            if (clone === void 0) { clone = f(); }
            if (tree) {
                var newTree_1 = enhanceThis(tree).newBinaryTree(tree[_.value]);
                newTree_1.setLeft(clone(tree[_.left]));
                newTree_1.setRight(clone(tree[_.right]));
                return newTree_1;
            }
            return null;
        }; });
        clone = function (tree) {
            var clone;
            clone = U.trampoline_(function (clone, tree, cont) {
                if (cont === void 0) { cont = function (tree) { return tree; }; }
                if (tree) {
                    var newTree_2 = enhanceThis(tree).newBinaryTree(tree[_.value]);
                    return (clone(tree[_.left], function (left) { return (clone(tree[_.right], function (right) { return (newTree_2.setLeft(left),
                        newTree_2.setRight(right),
                        cont(newTree_2)); })); }));
                }
                return cont(null);
            });
            return clone(tree);
        };
        var newTree = enhanceThis(this).newBinaryTree(this[_.value]);
        newTree.setLeft(clone(this[_.left]));
        newTree.setRight(clone(this[_.right]));
        return newTree;
    };
    BinaryTree.prototype.inorderTraverse = function (callback) {
        var inorderTraverse;
        inorderTraverse = U.define(function (f) { return function (tree, inorderTraverse) {
            if (inorderTraverse === void 0) { inorderTraverse = f(); }
            if (tree[_.left])
                inorderTraverse(tree[_.left]);
            callback(tree);
            if (tree[_.right])
                inorderTraverse(tree[_.right]);
        }; });
        inorderTraverse = function (tree) {
            var inorderTraverse;
            inorderTraverse = U.trampoline_(function (inorderTraverse, tree, cont) {
                if (cont === void 0) { cont = function () { }; }
                if (tree) {
                    return (inorderTraverse(tree[_.left], function () { return (callback(tree),
                        inorderTraverse(tree[_.right], cont)); }));
                }
                return cont();
            });
            return inorderTraverse(tree);
        };
        inorderTraverse(this);
    };
    BinaryTree.prototype.postorderTraverse = function (callback) {
        var postorderTraverse;
        postorderTraverse = U.define(function (f) { return function (tree, postorderTraverse) {
            if (postorderTraverse === void 0) { postorderTraverse = f(); }
            if (tree[_.left])
                postorderTraverse(tree[_.left]);
            if (tree[_.right])
                postorderTraverse(tree[_.right]);
            callback(tree);
        }; });
        postorderTraverse = function (tree) {
            var postorderTraverse;
            postorderTraverse = U.trampoline_(function (postorderTraverse, tree, cont) {
                if (cont === void 0) { cont = function () { }; }
                if (tree) {
                    return (postorderTraverse(tree[_.left], function () { return (postorderTraverse(tree[_.right], function () { return (callback(tree),
                        cont()); })); }));
                }
                return cont();
            });
            return postorderTraverse(tree);
        };
        return postorderTraverse(this);
    };
    BinaryTree.prototype.preorderTraverse = function (callback) {
        var preorderTraverse;
        preorderTraverse = U.define(function (f) { return function (tree, preorderTraverse) {
            if (preorderTraverse === void 0) { preorderTraverse = f(); }
            if (tree) {
                callback(tree);
                preorderTraverse(tree[_.left]);
                preorderTraverse(tree[_.right]);
            }
        }; });
        return preorderTraverse(this);
    };
    BinaryTree.prototype.inorderTraverse_ = function (callback) {
        var inorderTraverse;
        inorderTraverse = U.define(function (f) { return function (tree, inorderTraverse) {
            if (inorderTraverse === void 0) { inorderTraverse = f(); }
            if (tree[_.left] && inorderTraverse(tree[_.left])) {
                return true;
            }
            ;
            if (callback(tree)) {
                return true;
            }
            ;
            if (tree[_.right] && inorderTraverse(tree[_.right])) {
                return true;
            }
            return false;
        }; });
        inorderTraverse = function (tree) {
            var inorderTraverse;
            inorderTraverse = U.trampoline_(function (inorderTraverse, tree, cont) {
                if (cont === void 0) { cont = function (doBreak) { return doBreak; }; }
                if (tree) {
                    return (inorderTraverse(tree[_.left], function (doBreak) {
                        if (doBreak) {
                            return cont(doBreak);
                        }
                        doBreak = callback(tree);
                        if (doBreak) {
                            return cont(doBreak);
                        }
                        return inorderTraverse(tree[_.right], cont);
                    }));
                }
                return cont(false);
            });
            return inorderTraverse(tree);
        };
        return inorderTraverse(this);
    };
    BinaryTree.prototype.computeHeight = function (callback) {
        var height = (function (tree) {
            if (tree) {
                var height_1 = tree['_height_BinaryTree_'];
                return typeof height_1 === 'number' ? height_1 : -1;
            }
            return -1;
        });
        var setHeight = (function (tree) {
            tree['_height_BinaryTree_'] = max(height(tree[_.left]), height(tree[_.right])) + 1;
        });
        this.postorderTraverse(function (tree) {
            setHeight(tree);
            callback(tree, height(tree));
        });
    };
    BinaryTree.prototype.inorderMin = function () {
        var min;
        min = U.define(function (f) { return function (tree, min) {
            if (min === void 0) { min = f(); }
            return (tree[_.left] ? min(tree[_.left]) : tree);
        }; });
        min = U.trampoline_(function (min, tree) { return (tree[_.left] ? min(tree[_.left]) : tree); });
        return min(this);
    };
    BinaryTree.prototype.inorderMax = function () {
        var max;
        max = U.define(function (f) { return function (tree, max) {
            if (max === void 0) { max = f(); }
            return (tree[_.right] ? max(tree[_.right]) : tree);
        }; });
        max = U.trampoline_(function (max, tree) { return (tree[_.right] ? max(tree[_.right]) : tree); });
        return max(this);
    };
    BinaryTree.prototype.inorderSuccessor = function () {
        var successor;
        successor = U.define(function (f) { return function (tree, shouldSearchRight, successor) {
            if (shouldSearchRight === void 0) { shouldSearchRight = true; }
            if (successor === void 0) { successor = f(); }
            if (shouldSearchRight && tree[_.right]) {
                return tree[_.right].inorderMin();
            }
            else if (!tree[_.parent]) {
                return null;
            }
            else if (tree[_.parent][_.left] === tree) {
                return tree[_.parent];
            }
            else {
                return successor(tree[_.parent], false);
            }
        }; });
        successor = U.trampoline_(function (successor, tree, shouldSearchRight) {
            if (shouldSearchRight === void 0) { shouldSearchRight = true; }
            if (shouldSearchRight && tree[_.right]) {
                return tree[_.right].inorderMin();
            }
            else if (!tree[_.parent]) {
                return null;
            }
            else if (tree[_.parent][_.left] === tree) {
                return tree[_.parent];
            }
            else {
                return successor(tree[_.parent], false);
            }
        });
        return successor(this);
    };
    BinaryTree.prototype.inorderPredecessor = function () {
        var predecessor;
        predecessor = U.define(function (f) { return function (tree, shouldSearchLeft, predecessor) {
            if (shouldSearchLeft === void 0) { shouldSearchLeft = true; }
            if (predecessor === void 0) { predecessor = f(); }
            if (shouldSearchLeft && tree[_.left]) {
                return tree[_.left].inorderMax();
            }
            else if (!tree[_.parent]) {
                return null;
            }
            else if (tree[_.parent][_.right] === tree) {
                return tree[_.parent];
            }
            else {
                return predecessor(tree[_.parent], false);
            }
        }; });
        predecessor = U.trampoline_(function (predecessor, tree, shouldSearchLeft) {
            if (shouldSearchLeft === void 0) { shouldSearchLeft = true; }
            if (shouldSearchLeft && tree[_.left]) {
                return tree[_.left].inorderMax();
            }
            else if (!tree[_.parent]) {
                return null;
            }
            else if (tree[_.parent][_.right] === tree) {
                return tree[_.parent];
            }
            else {
                return predecessor(tree[_.parent], false);
            }
        });
        return predecessor(this);
    };
    BinaryTree.prototype.preorderSuccessor = function () {
        var preorderSuccessor;
        preorderSuccessor = function (tree) {
            if (tree) {
                if (tree[_.left]) {
                    tree = tree[_.left];
                }
                else {
                    tree = tree.closestAscendantRightSibling();
                }
            }
            return tree;
        };
        return preorderSuccessor(this);
    };
    BinaryTree.prototype.preorderPredecessor = function () {
        var tree = this;
        if (!tree[_.parent] || tree === tree[_.parent][_.left] || !tree[_.parent][_.left]) {
            tree = tree[_.parent];
        }
        else {
            tree = tree[_.parent][_.left];
            tree = tree.deepestRightmost();
        }
        return tree;
    };
    BinaryTree.prototype.preorderMin = function () {
        return this;
    };
    BinaryTree.prototype.preorderMax = function () {
        return this.deepestRightmost();
    };
    BinaryTree.prototype.postorderSuccessor = function () {
        var tree = this;
        if (!tree[_.parent] || tree === tree[_.parent][_.right] || !tree[_.parent][_.right]) {
            tree = tree[_.parent];
        }
        else {
            tree = tree[_.parent][_.right];
            tree = tree.deepestLeftmost();
        }
        return tree;
    };
    BinaryTree.prototype.postorderPredecessor = function () {
        var postorderPredecessor;
        postorderPredecessor = function (tree) {
            if (tree) {
                if (tree[_.right]) {
                    tree = tree[_.right];
                }
                else if (tree[_.left]) {
                    tree = tree[_.left];
                }
                else {
                    tree = tree.closestAscendantLeftSibling();
                }
            }
            return tree;
        };
        return postorderPredecessor(this);
    };
    BinaryTree.prototype.postorderMin = function () {
        return this.deepestLeftmost();
    };
    BinaryTree.prototype.postorderMax = function () {
        return this;
    };
    BinaryTree.prototype.deepestLeftmost = function () {
        var deepestLeftmost;
        deepestLeftmost = function (tree) {
            while (!tree[_.left] && tree[_.right]) {
                tree = tree[_.right];
            }
            while (tree[_.left]) {
                while (tree[_.left]) {
                    tree = tree[_.left];
                }
                if (tree[_.right]) {
                    tree = tree[_.right];
                }
            }
            return tree;
        };
        return deepestLeftmost(this);
    };
    BinaryTree.prototype.deepestRightmost = function () {
        var deepestRightmost;
        deepestRightmost = function (tree) {
            while (!tree[_.right] && tree[_.left]) {
                tree = tree[_.left];
            }
            while (tree[_.right]) {
                while (tree[_.right]) {
                    tree = tree[_.right];
                }
                if (tree[_.left]) {
                    tree = tree[_.left];
                }
            }
            return tree;
        };
        return deepestRightmost(this);
    };
    BinaryTree.prototype.closestAscendantRightSibling = function () {
        var closestAscendantRightSibling;
        closestAscendantRightSibling = function (tree) {
            if (tree) {
                var prevTree = tree;
                while (tree && (!tree[_.right] || tree[_.right] === prevTree)) {
                    prevTree = tree;
                    tree = tree[_.parent];
                }
                if (tree) {
                    tree = tree[_.right];
                }
            }
            return tree;
        };
        return closestAscendantRightSibling(this);
    };
    BinaryTree.prototype.closestAscendantLeftSibling = function () {
        var closestAscendantLeftSibling;
        closestAscendantLeftSibling = function (tree) {
            if (tree) {
                var prevTree = tree;
                while (tree && (!tree[_.left] || tree[_.left] === prevTree)) {
                    prevTree = tree;
                    tree = tree[_.parent];
                }
                if (tree) {
                    tree = tree[_.left];
                }
            }
            return tree;
        };
        return closestAscendantLeftSibling(this);
    };
    return BinaryTree;
}); };
exports.BinaryTreeMixin = BinaryTreeMixin;
var BinaryTree = (function () {
    var BinaryTree;
    BinaryTree = function () { return (function () {
        var BinaryTree = (C.mix(BinaryTreeBase())
            .with(NAryTree_1.NAryTreeMixin, BinaryTreeMixin(), Fluent_1.FluentMixin)
            .Class());
        return BinaryTree;
    })(); };
    var BinaryTreeBase = function () { return (function () {
        var BinaryTreeBase = new C.Class(function (value) {
            this[_.value] = value;
        });
        BinaryTreeBase.prototype.newBinaryTree = function (value) { return new (BinaryTreeAlias())(value); };
        BinaryTreeBase.prototype.nullBinaryTree = function () { return nullBinaryTree; };
        BinaryTreeBase.prototype.newNAryTree = function () { return new NAryTree_1.NAryTree; };
        BinaryTreeBase.prototype.newFluent = function () { return new Fluent_1.Fluent; };
        return BinaryTreeBase;
    })(); };
    var nullBinaryTree = new (BinaryTree())(U.placeholder());
    return P.Object.assign(BinaryTree, {
        null: nullBinaryTree,
        Base: BinaryTreeBase,
    });
})();
exports.BinaryTree = BinaryTree;
var BinaryTreeAlias = BinaryTree;
var max = C.StrictWeakOrdering.max(function (a, b) { return a < b; });
