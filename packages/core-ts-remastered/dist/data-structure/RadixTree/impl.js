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
exports.RadixTreeInternalKeys = exports.RadixTreeMixinPlus = exports.RadixTreeMixin = exports.RadixTree = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/NAryTree/impl");
var impl_2 = require("lib/data-structure/Array/impl");
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var RadixTreeInternalKeys = {
    RadixTree: Symbol(),
    keyPrefix: Symbol(),
    parent: Symbol(),
    children: Symbol(),
};
exports.RadixTreeInternalKeys = RadixTreeInternalKeys;
var _ = RadixTreeInternalKeys;
var RadixTreeMixin = (function () {
    return new $.Mixin($.memoize(function (RadixTree) { return (new $.Class(function () {
        this[_.RadixTree] = true;
        this[_.keyPrefix] = this.ctorArgs()[0];
        var parent = this.parent();
        this.parent = RadixTree().prototype.parent;
        if (parent)
            parent[_.children].push(this);
        this[_.parent] = parent;
        this[_.children] = [];
    })); }), function (RadixTree) {
        RadixTree.prototype.RadixTree = (0, common_1.callMethod)(RadixTree, _);
        var Static = RadixTree.prototype.RadixTree.static;
        Static = RadixTree.prototype.RadixTree.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.RadixTree] === true;
        });
        RadixTree.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        RadixTree.prototype.newNAryTree = function (value) {
            return this.NAryTree()('newNAryTree')(value);
        };
        RadixTree.prototype.parent = function () {
            return this[_.parent];
        };
        RadixTree.prototype.shouldOmitBlankPrefix = function () { return true; };
        RadixTree.prototype.insert = function (key) {
            var detachFromParent;
            detachFromParent = function (tree) {
                var parent = null;
                if (parent = tree[_.parent]) {
                    var iTree = parent[_.children].findIndex(function (child) { return child === tree; });
                    if (iTree != -1) {
                        parent[_.children].splice(iTree, 1);
                    }
                }
            };
            var insert;
            insert = $.Y(function (insert) { return function (tree, key) {
                var child = tree[_.children].find(function (child) { return child[_.keyPrefix] !== '' && findSubstringIndex(child[_.keyPrefix], key) != -1; });
                if (child) {
                    if (child[_.keyPrefix] === key) {
                        return tree;
                    }
                    detachFromParent(child);
                    var iSubstring = findSubstringIndex(child[_.keyPrefix], key);
                    var root_1 = newRadixTree(tree, key.substring(0, iSubstring + 1), child[_.parent]);
                    child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
                    if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
                        child[_.children].forEach(function (child) {
                            child[_.parent] = root_1;
                            root_1[_.children].push(child);
                        });
                    }
                    else {
                        child[_.parent] = root_1;
                        root_1[_.children].push(child);
                    }
                    return insert(root_1, key.substring(iSubstring + 1));
                }
                child = tree[_.children].find(function (child) { return child[_.keyPrefix] !== '' && findSubstringIndex(key, child[_.keyPrefix]) != -1; });
                if (child) {
                    if (child[_.keyPrefix] === key) {
                        return tree;
                    }
                    detachFromParent(child);
                    var iSubstring = findSubstringIndex(key, child[_.keyPrefix]);
                    var root_2 = newRadixTree(tree, key.substring(0, iSubstring + 1), child[_.parent]);
                    child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
                    if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
                        child[_.children].forEach(function (child) {
                            child[_.parent] = root_2;
                            root_2[_.children].push(child);
                        });
                    }
                    else {
                        child[_.parent] = root_2;
                        root_2[_.children].push(child);
                    }
                    return insert(root_2, key.substring(iSubstring + 1));
                }
                return newRadixTree(tree, key, tree);
            }; });
            insert = $.Y.trampoline($.Y.Gen_tailrec(function (insert, _a) {
                var tree = _a[0], key = _a[1];
                var child = tree[_.children].find(function (child) { return child[_.keyPrefix] !== '' && findSubstringIndex(child[_.keyPrefix], key) != -1; });
                if (child) {
                    if (child[_.keyPrefix] === key) {
                        return 0 ||
                            tree;
                    }
                    detachFromParent(child);
                    var iSubstring = findSubstringIndex(child[_.keyPrefix], key);
                    var root_3 = newRadixTree(tree, key.substring(0, iSubstring + 1), child.parent());
                    child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
                    if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
                        child[_.children].forEach(function (child) {
                            child[_.parent] = root_3;
                            root_3[_.children].push(child);
                        });
                    }
                    else {
                        child[_.parent] = root_3;
                        root_3[_.children].push(child);
                    }
                    return 0 ||
                        insert(root_3, key.substring(iSubstring + 1));
                }
                child = tree[_.children].find(function (child) { return child[_.keyPrefix] !== '' && findSubstringIndex(key, child[_.keyPrefix]) != -1; });
                if (child) {
                    if (child[_.keyPrefix] === key) {
                        return 0 ||
                            tree;
                    }
                    detachFromParent(child);
                    var iSubstring = findSubstringIndex(key, child[_.keyPrefix]);
                    var root_4 = newRadixTree(tree, key.substring(0, iSubstring + 1), child.parent());
                    child[_.keyPrefix] = child[_.keyPrefix].substring(iSubstring + 1);
                    if (tree.shouldOmitBlankPrefix() && child[_.keyPrefix] === '' && child[_.children].length > 0) {
                        child[_.children].forEach(function (child) {
                            child[_.parent] = root_4;
                            root_4[_.children].push(child);
                        });
                    }
                    else {
                        child[_.parent] = root_4;
                        root_4[_.children].push(child);
                    }
                    return 0 ||
                        insert(root_4, key.substring(iSubstring + 1));
                }
                return newRadixTree(tree, key, tree);
            }));
            return insert(this.getRoot(), key);
        };
        RadixTree.prototype.getRoot = function () {
            var root = this;
            var pointer = root.parent();
            while (pointer) {
                root = pointer;
                pointer = pointer.parent();
            }
            return root;
        };
        RadixTree.prototype.find_ = function (keyPrefix) {
            var find;
            find = $.Y(function (find) { return function (tree, keyPrefix) {
                if (keyPrefix === '') {
                    return tree;
                }
                var iSubstring = 0;
                var subtree = null;
                for (var i = 0, n = tree[_.children].length; i ^ n; i++) {
                    var child = tree[_.children][i];
                    iSubstring = findSubstringIndex(keyPrefix, child[_.keyPrefix]);
                    if (iSubstring != -1) {
                        subtree = child;
                        break;
                    }
                }
                if (subtree) {
                    return find(subtree, keyPrefix.substring(iSubstring + 1));
                }
                var prefixMatch = null;
                for (var i = 0, n = tree[_.children].length; i ^ n; i++) {
                    var child = tree[_.children][i];
                    iSubstring = findSubstringIndex(child[_.keyPrefix], keyPrefix);
                    if (iSubstring != -1) {
                        prefixMatch = child;
                        break;
                    }
                }
                return prefixMatch;
            }; });
            return find(this.getRoot(), keyPrefix);
        };
        RadixTree.prototype._find = function (keyPrefix) {
            var find;
            find = $.Y(function (find) { return function (tree, keyPrefix) {
                if (keyPrefix === '') {
                    if (tree[_.children].length != 0) {
                        for (var i = 0, n = tree[_.children].length; i ^ n; i++) {
                            var child = tree[_.children][i];
                            if (child[_.keyPrefix] === '') {
                                return child;
                            }
                        }
                    }
                    return tree;
                }
                var iSubstring = -1;
                var subtree = null;
                for (var i = 0, n = tree[_.children].length; i ^ n; i++) {
                    var child = tree[_.children][i];
                    iSubstring = findSubstringIndex(keyPrefix, child[_.keyPrefix]);
                    if (iSubstring != -1) {
                        subtree = child;
                        break;
                    }
                }
                if (subtree) {
                    return find(subtree, keyPrefix.substring(iSubstring + 1));
                }
                return null;
            }; });
            return find(this.getRoot(), keyPrefix);
        };
        RadixTree.prototype.find = function (key) {
            var subtree = this._find(key);
            if (subtree && subtree[_.children].length == 0) {
                return subtree;
            }
            return null;
        };
        RadixTree.prototype.findPrefixMatches = function (keyPrefix, limit) {
            if (limit === void 0) { limit = Number.MAX_SAFE_INTEGER; }
            var subtreePrefixMatch = this.find_(keyPrefix);
            if (subtreePrefixMatch) {
                var collectPrefixMatches = void 0;
                collectPrefixMatches = $.Y(function (collectPrefixMatches) { return function (tree, accPrefixMatch) {
                    if (accPrefixMatch === void 0) { accPrefixMatch = new impl_2.Array.ES6; }
                    if (tree.isLeaf()) {
                        if (accPrefixMatch.length < limit) {
                            return (accPrefixMatch.push(tree.computeKey()), accPrefixMatch);
                        }
                        return accPrefixMatch;
                    }
                    for (var i = 0, n = tree[_.children].length; i ^ n; i++) {
                        var child = tree[_.children][i];
                        accPrefixMatch = collectPrefixMatches(child, accPrefixMatch);
                        if (!(accPrefixMatch.length < limit)) {
                            break;
                        }
                    }
                    return accPrefixMatch;
                }; });
                return collectPrefixMatches(subtreePrefixMatch).Array('_')('array');
            }
            return [];
        };
        RadixTree.prototype.computeKey = function () {
            var key = '';
            var pointer = this;
            while (pointer) {
                key = "".concat(pointer[_.keyPrefix]).concat(key);
                pointer = pointer.parent();
            }
            return key;
        };
        RadixTree.prototype.remove = function (key) {
            var subtree = this.find(key);
            var parent;
            if (subtree && (parent = subtree.parent())) {
                var iSubtree = -1;
                for (var i = 0, n = parent[_.children].length; i ^ n; i++) {
                    var child = parent[_.children][i];
                    if (child === subtree) {
                        iSubtree = i;
                        break;
                    }
                }
                if (iSubtree != -1) {
                    var subtreesRemoved = parent[_.children].splice(iSubtree, 1);
                    if (subtreesRemoved.length != 1) {
                        return null;
                    }
                    return subtreesRemoved[0];
                }
            }
            return null;
        };
        RadixTree.prototype.isNull = function () { return false; };
        RadixTree.prototype.toLabel = function () {
            return "'".concat(this[_.keyPrefix], "'");
        };
        RadixTree.prototype.closestAscendant = function () {
            return this.parent();
        };
        RadixTree.prototype.closestDescendants = function () {
            return this[_.children];
        };
        RadixTree.prototype.toString = function () {
            this.draw({}, function (accString, shouldSkipLine) {
                process.stdout.write(accString);
                if (shouldSkipLine) {
                    process.stdout.write('\n');
                }
            });
            return '\n';
        };
        return RadixTree;
    });
});
exports.RadixTreeMixin = RadixTreeMixin;
var RadixTreeMixinPlus = (function () {
    return $.applyL($.Mixin.identity())($.applyR(function (_) { return $.Mixin.compose((0, impl_1.NAryTreeMixin)())(_); }))($.applyR(function (_) { return $.Mixin.compose(RadixTreeMixin())(_); }))(function (_) { return _; });
});
exports.RadixTreeMixinPlus = RadixTreeMixinPlus;
var RadixTree = (function () {
    var RadixTree;
    RadixTree = (function () {
        var RadixTree;
        RadixTree = (function () {
            return 0 ||
                $.applyL(RadixTreeSuper())($.applyR(function (_) { return RadixTreeMixinPlus()(_); }))(function (_) { return _; });
        })();
        var cloneRadixTree = function () { return RadixTreeThunk(); };
        cloneRadixTree = function () {
            var NextRadixTree = RadixTreeThunk();
            var callMethod = NextRadixTree.prototype.RadixTree;
            $.Class.clone(RadixTree, NextRadixTree);
            NextRadixTree.prototype.RadixTree = callMethod;
            return NextRadixTree;
        };
        RadixTree.static = RadixTree.prototype.RadixTree.static;
        RadixTree.static.static = RadixTree.static;
        RadixTree.static.ES6 = RadixTree;
        RadixTree.static.clone = cloneRadixTree;
        RadixTree.static.hof = {};
        $.initializeProperties(RadixTree.static, RadixTree);
        return RadixTree;
    });
    var RadixTreeThunk = RadixTree;
    RadixTree.Super = (function () {
        return $.applyL(new $.Class(function (key, parent) {
            if (parent === void 0) { parent = rootRadixTree(); }
            this.ctorArgs = function () { return [key]; };
            this.parent = function () { return parent; };
        }))($.applyR(function (RadixTreeSuper) {
            RadixTreeSuper.prototype.ctorArgs = function () { throw new ReferenceError; };
            RadixTreeSuper.prototype.parent = function () { throw new ReferenceError; };
            return RadixTreeSuper;
        }))($.applyR(function (_) { return (0, impl_1.NAryTreeMixin)()(_); }))(function (_) { return _; });
    });
    var RadixTreeSuper = RadixTree.Super;
    RadixTree.root = (function () {
        var rootRadixTree = new (RadixTree())('', null);
        return function () { return rootRadixTree; };
    })();
    var rootRadixTree = RadixTree.root;
    var Static = RadixTree().static;
    $.initializeProperties(Static, RadixTree, 'ES6', 'clone', 'is', 'hof');
    return RadixTree;
})();
exports.RadixTree = RadixTree;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor)(value);
});
var newRadixTree = (function (thisArg, key, parent) {
    return new (thisArg.constructor /* || RadixTree()*/)(key, parent);
});
exports.default = RadixTree;
function findSubstringIndex(outer, inner) {
    var ln = inner.length;
    if (outer.length < ln) {
        return -1;
    }
    else {
        var i = 0;
        for (; i ^ ln; i++) {
            var charInner = inner.charAt(i);
            var charOuter = outer.charAt(i);
            if (charInner !== charOuter) {
                break;
            }
        }
        return i - 1;
    }
}
