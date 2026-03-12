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
exports.NAryTreeInternalKeys = exports.NAryTreeMixin = exports.NAryTree = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var impl_1 = require("lib/data-structure/Array/impl");
var NAryTreeInternalKeys = {
    NAryTree: Symbol(),
    value: Symbol(),
};
exports.NAryTreeInternalKeys = NAryTreeInternalKeys;
var _ = NAryTreeInternalKeys;
var NAryTreeMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.NAryTree] = true;
        this[_.value] = this.ctorArgs()[0];
    }), function (NAryTree) {
        NAryTree.prototype.NAryTree = (0, common_1.callMethod)(NAryTree, _);
        var Static = NAryTree.prototype.NAryTree.static;
        Static = NAryTree.prototype.NAryTree.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.NAryTree] === true;
        });
        NAryTree.prototype.new = function (value) {
            return newNAryTree(this, value);
        };
        NAryTree.prototype.newNAryTree = function (value) {
            return this.new(value);
        };
        NAryTree.prototype.clone = function () {
            var clone;
            clone = $.Y(function (clone) { return function (tree) {
                if (tree) {
                    var _a = tree.localClone(), newTree_1 = _a[0], connect_1 = _a[1];
                    tree.closestDescendants()
                        .forEach(function (subtree, i) {
                        if (subtree.isNull())
                            return;
                        var newSubtree = clone(subtree);
                        if (newSubtree)
                            connect_1(newTree_1, newSubtree, i);
                    });
                    return newTree_1;
                }
                return null;
            }; });
            return clone(this);
        };
        NAryTree.prototype.globalClone = NAryTree.prototype.clone;
        NAryTree.prototype.localClone = function () { throw new ReferenceError; };
        NAryTree.prototype.isRoot = function () {
            return this.closestAscendant() === null;
        };
        NAryTree.prototype.isLeaf = function () {
            return this.closestDescendants().length == 0;
        };
        NAryTree.prototype.breadthFirstSearch = function (callback) {
            var breadthFirstSearch;
            breadthFirstSearch = $.Y(function (breadthFirstSearch) { return function (tree) {
                var doBreak = false;
                var trees = new impl_1.Array.ES6([tree]);
                while (trees.length > 0) {
                    var n = trees.length;
                    for (var i = 0; i ^ n; i++) {
                        var tree_1 = trees[i];
                        doBreak = callback(tree_1);
                        if (doBreak)
                            break;
                        tree_1.closestDescendants().forEach(function (child) {
                            if (!child.isNull()) {
                                trees.push(child);
                            }
                        });
                    }
                    if (doBreak)
                        break;
                    trees.shiftN(n);
                    //trees = trees.slice(n);
                }
                return doBreak;
            }; });
            return breadthFirstSearch(this);
        };
        NAryTree.prototype.depthFirstSearch = function (callback) {
            var depthFirstSearch;
            depthFirstSearch = $.Y(function (depthFirstSearch) { return function (tree) {
                if (tree.isNull()) {
                    return false;
                }
                var doBreak = callback(tree);
                if (doBreak) {
                    return doBreak;
                }
                var children = tree.closestDescendants();
                for (var i = 0, n = children.length; i ^ n; i++) {
                    var child = children[i];
                    doBreak = depthFirstSearch(child);
                    if (doBreak) {
                        break;
                    }
                }
                return doBreak;
            }; });
            //return depthFirstSearch(this);
            depthFirstSearch = function (tree) {
                var depthFirstSearch;
                depthFirstSearch = $.Y.trampoline($.Y.Gen_cps(function (depthFirstSearch, _a) {
                    var tree = _a[0], cont = _a[1];
                    cont || (cont = function (doBreak) { return doBreak; });
                    if (tree.isNull()) {
                        return cont(false);
                    }
                    var doBreak = callback(tree);
                    if (doBreak) {
                        return cont(doBreak);
                    }
                    var makeCont;
                    makeCont = function (_) { return _; };
                    makeCont =
                        $.applyL(makeCont)(function (makeCont) { return (function (cont) { return makeCont(cont); }); });
                    var children = tree.closestDescendants();
                    var _loop_1 = function (i, n) {
                        var child = children[i];
                        makeCont =
                            $.applyL(makeCont)(function (makeCont) { return (function (cont) { return makeCont(function (doBreak) {
                                if (doBreak)
                                    return cont(doBreak);
                                return depthFirstSearch(child, cont);
                            }); }); });
                    };
                    for (var i = 0, n = children.length; i ^ n; i++) {
                        _loop_1(i, n);
                    }
                    return makeCont(cont)(doBreak);
                }));
                return depthFirstSearch(tree);
            };
            return depthFirstSearch(this);
        };
        NAryTree.prototype.draw = function (conf, onDraw) {
            var _a = conf.depth, depth = _a === void 0 ? 10 : _a, _b = conf.stringChildLink, stringChildLink = _b === void 0 ? '+---' : _b, _c = conf.stringDepthHead, stringDepthHead = _c === void 0 ? "|" + " " + " " + " " : _c, _d = conf.stringDepthTail, stringDepthTail = _d === void 0 ? " " + " " + " " + " " : _d;
            var flags = new impl_1.Array.ES6();
            for (var iDepth = 0; iDepth ^ depth; iDepth++) {
                flags[iDepth] = true;
            }
            var draw = (function () {
                return function (tree, accString, shouldSkipLine) {
                    if (accString === void 0) { accString = ''; }
                    if (shouldSkipLine === void 0) { shouldSkipLine = true; }
                    if (tree) {
                        accString = "".concat(accString).concat(tree.toLabel());
                    }
                    return onDraw(accString, shouldSkipLine);
                };
            })();
            var drawNAryTree;
            drawNAryTree = $.Y(function (drawNAryTree) { return function (tree, flags, depth, isLast) {
                if (depth === void 0) { depth = 0; }
                if (isLast === void 0) { isLast = false; }
                for (var i_1 = 1; i_1 < depth; ++i_1) {
                    if (flags[i_1]) {
                        draw(null, stringDepthHead, false);
                    }
                    else {
                        draw(null, stringDepthTail, false);
                    }
                }
                if (depth == 0) {
                    draw(tree);
                }
                else {
                    if (isLast) {
                        flags[depth] = false;
                    }
                    draw(null, stringChildLink, false);
                    draw(tree);
                }
                var i = 0;
                var closestDescendants = tree.closestDescendants();
                for (var iChild = 0, n = closestDescendants.length; iChild ^ n; iChild++) {
                    var childNode = closestDescendants[iChild];
                    drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
                }
                flags[depth] = true;
            }; });
            drawNAryTree = function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                return ($.Y.trampoline($.Y.Gen_cps(function (drawNAryTree, _a) {
                    var tree = _a[0], flags = _a[1], _b = _a[2], depth = _b === void 0 ? 0 : _b, _c = _a[3], isLast = _c === void 0 ? false : _c, _d = _a[4], cont = _d === void 0 ? $.Y.cont : _d;
                    for (var i = 1; i < depth; ++i) {
                        if (flags[i]) {
                            draw(null, stringDepthHead, false);
                        }
                        else {
                            draw(null, stringDepthTail, false);
                        }
                    }
                    if (depth == 0) {
                        draw(tree);
                    }
                    else {
                        if (isLast) {
                            flags[depth] = false;
                        }
                        draw(null, stringChildLink, false);
                        draw(tree);
                    }
                    var makeCont = function (_) { return _; };
                    var closestDescendants = new impl_1.Array.ES6(tree.closestDescendants());
                    var n = closestDescendants.length;
                    makeCont =
                        $.applyL(makeCont)(function (makeCont) { return (function (cont) { return makeCont(closestDescendants.reduceR(cont, function (cont, child, i) { return (function () { return drawNAryTree(child, flags, depth + 1, i == n - 1, cont); }); })); }); });
                    makeCont =
                        $.applyL(makeCont)(function (makeCont) { return (function (cont) { return makeCont(function () {
                            flags[depth] = true;
                            return cont();
                        }); }); });
                    return makeCont(cont)();
                })).apply(void 0, args));
            };
            return drawNAryTree(this, flags);
        };
        NAryTree.prototype.draw = function (conf, onDraw) {
            var _a = conf.depth, depth = _a === void 0 ? 10 : _a, _b = conf.stringChildLink, stringChildLink = _b === void 0 ? '+' + '-' + '-' + '-' : _b, _c = conf.stringDepthHead, stringDepthHead = _c === void 0 ? "|" + " " + " " + " " : _c, _d = conf.stringDepthTail, stringDepthTail = _d === void 0 ? " " + " " + " " + " " : _d;
            var flags = [];
            for (var iDepth = 0; iDepth ^ depth; iDepth++) {
                flags[iDepth] = true;
            }
            var draw = function (tree, accString, shouldSkipLine) {
                if (accString === void 0) { accString = ''; }
                if (shouldSkipLine === void 0) { shouldSkipLine = true; }
                if (tree) {
                    accString = "".concat(accString).concat(tree.toLabel());
                }
                onDraw(accString, shouldSkipLine);
            };
            var drawNAryTree;
            drawNAryTree = $.Y(function (drawNAryTree) { return function (tree, flags, depth, isLast) {
                if (depth === void 0) { depth = 0; }
                if (isLast === void 0) { isLast = false; }
                for (var iDepth = 1; iDepth < depth; ++iDepth) {
                    if (flags[iDepth]) {
                        draw(null, stringDepthHead, false);
                    }
                    else {
                        draw(null, stringDepthTail, false);
                    }
                }
                if (depth == 0) {
                    draw(tree);
                }
                else {
                    if (isLast) {
                        flags[depth] = false;
                    }
                    draw(null, stringChildLink, false);
                    draw(tree);
                }
                var i = 0;
                var closestDescendants = tree.closestDescendants();
                for (var iChild = 0, n = closestDescendants.length; iChild ^ n; iChild++) {
                    var childNode = closestDescendants[iChild];
                    drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
                }
                flags[depth] = true;
            }; });
            drawNAryTree = (function () {
                var drawNAryTree;
                drawNAryTree = $.Y.trampoline($.Y.Gen_cps(function (drawNAryTree, _a) {
                    var tree = _a[0], flags = _a[1], _b = _a[2], depth = _b === void 0 ? 0 : _b, _c = _a[3], isLast = _c === void 0 ? false : _c, _d = _a[4], cont = _d === void 0 ? $.Y.cont : _d, _e = _a[5], brk = _e === void 0 ? false : _e;
                    if (brk)
                        return 0 ||
                            cont();
                    for (var iDepth = 1; iDepth < depth; ++iDepth) {
                        if (flags[iDepth]) {
                            draw(null, stringDepthHead, false);
                        }
                        else {
                            draw(null, stringDepthTail, false);
                        }
                    }
                    if (depth == 0) {
                        draw(tree);
                    }
                    else {
                        if (isLast) {
                            flags[depth] = false;
                        }
                        draw(null, stringChildLink, false);
                        draw(tree);
                    }
                    var closestDescendants = tree.closestDescendants();
                    cont = $.applyL(cont)(function (cont) { return function () {
                        flags[depth] = true;
                        return 0 ||
                            cont();
                    }; });
                    var _loop_2 = function (nChild, iChild) {
                        var childNode = closestDescendants[iChild];
                        var isLast_1 = iChild == nChild - 1;
                        cont = $.applyL(cont)(function (cont) { return function () { return (drawNAryTree(childNode, flags, depth + 1, isLast_1, cont)); }; });
                    };
                    for (var nChild = closestDescendants.length, iChild = nChild - 1; !(iChild < 0); iChild--) {
                        _loop_2(nChild, iChild);
                    }
                    return 0 ||
                        drawNAryTree(tree, flags, depth, isLast, cont, true);
                }));
                return drawNAryTree;
            })();
            return drawNAryTree(this, flags);
        };
        NAryTree.prototype.drawThunk = function (conf, onDraw) {
            var _a = conf.depth, depth = _a === void 0 ? 10 : _a, _b = conf.stringChildLink, stringChildLink = _b === void 0 ? '+' + '-' + '-' + '-' : _b, _c = conf.stringDepthHead, stringDepthHead = _c === void 0 ? "|" + " " + " " + " " : _c, _d = conf.stringDepthTail, stringDepthTail = _d === void 0 ? " " + " " + " " + " " : _d;
            var flags = [];
            for (var iDepth = 0; iDepth ^ depth; iDepth++) {
                flags[iDepth] = true;
            }
            var draw = function (tree, accString, shouldSkipLine) {
                if (accString === void 0) { accString = ''; }
                if (shouldSkipLine === void 0) { shouldSkipLine = true; }
                if (tree) {
                    accString = "".concat(accString).concat(tree.toLabel());
                }
                onDraw(accString, shouldSkipLine);
            };
            var drawNAryTree;
            drawNAryTree = $.Thunk.Y(function (drawNAryTree) { return function (tree, flags, depth, isLast, cont, brk) {
                if (depth === void 0) { depth = 0; }
                if (isLast === void 0) { isLast = false; }
                if (cont === void 0) { cont = function (_) { return _; }; }
                if (brk === void 0) { brk = false; }
                if (brk)
                    return 0 ||
                        new $.Thunk.ES6(function () { return cont(); });
                for (var iDepth = 1; iDepth < depth; ++iDepth) {
                    if (flags[iDepth]) {
                        draw(null, stringDepthHead, false);
                    }
                    else {
                        draw(null, stringDepthTail, false);
                    }
                }
                if (depth == 0) {
                    draw(tree);
                }
                else {
                    if (isLast) {
                        flags[depth] = false;
                    }
                    draw(null, stringChildLink, false);
                    draw(tree);
                }
                var closestDescendants = tree.closestDescendants();
                cont = $.applyL(cont)(function (cont) { return function () {
                    flags[depth] = true;
                    return 0 ||
                        new $.Thunk.ES6(function () { return cont(); });
                }; });
                var _loop_3 = function (nChild, iChild) {
                    var childNode = closestDescendants[iChild];
                    var isLast_2 = iChild == nChild - 1;
                    cont = $.applyL(cont)(function (cont) { return (function () { return new $.Thunk.ES6(function () { return drawNAryTree(childNode, flags, depth + 1, isLast_2, cont); }); }); });
                };
                for (var nChild = closestDescendants.length, iChild = nChild - 1; !(iChild < 0); iChild--) {
                    _loop_3(nChild, iChild);
                }
                return 0 ||
                    new $.Thunk.ES6(function () { return drawNAryTree(tree, flags, depth, isLast, cont, true); });
            }; });
            return drawNAryTree(this, flags);
        };
        NAryTree.prototype.size = function () {
            var size;
            size = $.Y(function (size) { return function (tree) { return (tree.isNull() ?
                0 :
                new impl_1.Array.ES6(tree.closestDescendants())
                    .reduceL(tree.localSize(), function (accSize, tree) { return (accSize + size(tree)); })); }; });
            size = (function () {
                var size;
                size = $.Y.trampoline($.Y.Gen_cps(function (size, _a) {
                    var tree = _a[0], _b = _a[1], cont = _b === void 0 ? $.Y.cont : _b;
                    return (tree.isNull() ?
                        cont(0) :
                        $.applyL(new impl_1.Array.ES6(tree.closestDescendants()).reduceL(cont, function (cont, tree) { return (function (acc0) { return size(tree, function (acc1) { return cont(acc0 + acc1); }); }); }))(function (cont) { return cont(tree.localSize()); }));
                }));
                return size;
            })();
            size = (function () {
                var size;
                size = $.Y.trampoline($.Y.Gen_cps(function (size, _a) {
                    var tree = _a[0], _b = _a[1], acc = _b === void 0 ? 0 : _b, _c = _a[2], cont = _c === void 0 ? $.Y.cont : _c, _d = _a[3], brk = _d === void 0 ? false : _d;
                    return (brk ?
                        cont(acc) :
                        tree.isNull() ?
                            size(tree, acc, cont, true) :
                            $.applyL(new impl_1.Array.ES6(tree.closestDescendants()).reduceL(cont, function (cont, tree) { return (function (acc) { return size(tree, acc, cont); }); }))(function (cont) { return size(tree, acc + tree.localSize(), cont, true); }));
                }));
                return size;
            })();
            return size(this);
        };
        NAryTree.prototype.globalSize = NAryTree.prototype.size;
        NAryTree.prototype.localSize = function () { return 1; };
        NAryTree.prototype.isNull = function () {
            throw new ReferenceError();
        };
        NAryTree.prototype.toLabel = function () {
            if (this.isNull()) {
                return 'null';
            }
            throw new ReferenceError();
        };
        NAryTree.prototype.closestAscendant = function () {
            throw new ReferenceError();
        };
        NAryTree.prototype.closestDescendants = function () {
            throw new ReferenceError();
        };
        NAryTree.prototype.toString = function () {
            var string = '';
            this.draw({}, function (accString, shouldSkipLine) {
                string += accString;
                if (shouldSkipLine) {
                    string += '\n';
                }
            });
            return string;
        };
        return NAryTree;
    });
});
exports.NAryTreeMixin = NAryTreeMixin;
var NAryTree = (function () {
    var NAryTree;
    NAryTree = (function () {
        var NAryTree;
        NAryTree = (function () {
            return 0 ||
                $.applyL(NAryTreeSuper())($.applyR(NAryTreeMixin()))(function (_) { return _; });
        })();
        var cloneNAryTree = function () { return NAryTreeThunk(); };
        cloneNAryTree = function () {
            var NextNAryTree = NAryTreeThunk();
            var callMethod = NextNAryTree.prototype.NAryTree;
            $.Class.clone(NAryTree, NextNAryTree);
            NextNAryTree.prototype.NAryTree = callMethod;
            return NextNAryTree;
        };
        NAryTree.static = NAryTree.prototype.NAryTree.static;
        NAryTree.static.static = NAryTree.static;
        NAryTree.static.ES6 = NAryTree;
        NAryTree.static.clone = cloneNAryTree;
        NAryTree.static.hof = {
            reflect: (function () {
                return function (NAryTree) {
                    return $.Class.override(NAryTree, 'closestDescendants')(function (closestDescendants) { return function () {
                        return new $.Function(closestDescendants).apply(this, []).reverse();
                    }; });
                };
            })
        };
        $.initializeProperties(NAryTree.static, NAryTree);
        return NAryTree;
    });
    var NAryTreeThunk = NAryTree;
    NAryTree.Super = (function () {
        return $.applyL(new $.Class(function (value) {
            this.ctorArgs = function () { return [value]; };
        }))($.applyR(function (NAryTreeSuper) {
            NAryTreeSuper.prototype.ctorArgs = function () { throw new ReferenceError; };
            return NAryTreeSuper;
        }))(function (_) { return _; });
    });
    var NAryTreeSuper = NAryTree.Super;
    var Static = NAryTree().static;
    $.initializeProperties(Static, NAryTree);
    return NAryTree;
})();
exports.NAryTree = NAryTree;
var newNAryTree = (function (thisArg, value) {
    return new (thisArg.constructor /* || NAryTree<T0>()*/)(value);
});
exports.default = NAryTree;
