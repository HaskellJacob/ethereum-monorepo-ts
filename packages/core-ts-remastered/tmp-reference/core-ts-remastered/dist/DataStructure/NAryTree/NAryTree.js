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
exports.NAryTreeSymbols = exports.NAryTreeMixin = exports.NAryTree = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var Vector_1 = require("lib/DataStructure/Vector");
var NAryTreeSymbols = {
    NAryTree: Symbol('NAryTree'),
};
exports.NAryTreeSymbols = NAryTreeSymbols;
var _ = NAryTreeSymbols;
var NAryTreeMixin = new C.Mixin(function (SuperClass, enhanceThis) {
    var NAryTree = new C.Class(function () {
        this[_.NAryTree] = true;
    });
    NAryTree.prototype.draw = function (conf, onDraw) {
        var _a = conf.depth, depth = _a === void 0 ? 10 : _a, _b = conf.stringChildLink, stringChildLink = _b === void 0 ? '+---' : _b, _c = conf.stringDepthHead, stringDepthHead = _c === void 0 ? "|" + " " + " " + " " : _c, _d = conf.stringDepthTail, stringDepthTail = _d === void 0 ? " " + " " + " " + " " : _d;
        var flags = new Vector_1.VectorES6();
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
        drawNAryTree = U.define(function (define) { return function (tree, flags, depth, isLast, drawNAryTree) {
            if (depth === void 0) { depth = 0; }
            if (isLast === void 0) { isLast = false; }
            if (drawNAryTree === void 0) { drawNAryTree = define(); }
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
            return (U.trampoline_(function (drawNAryTree, tree, flags, depth, isLast, cont) {
                if (depth === void 0) { depth = 0; }
                if (isLast === void 0) { isLast = false; }
                if (cont === void 0) { cont = function () { }; }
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
                var n = tree.closestDescendants().length;
                makeCont = U.apply(makeCont)(function (makeCont) { return function (cont) { return makeCont(tree.closestDescendants().reduceR(function (cont, child, i) { return (function () { return drawNAryTree(child, flags, depth + 1, i == n - 1, cont); }); }, cont)); }; });
                makeCont = U.apply(makeCont)(function (makeCont) { return function (cont) { return makeCont(function () {
                    flags[depth] = true;
                    return cont();
                }); }; });
                return makeCont(cont)();
            }).apply(void 0, args));
        };
        return drawNAryTree(this, flags);
        return ((function drawNAryTree(tree, flags, depth, isLast) {
            if (depth === void 0) { depth = 0; }
            if (isLast === void 0) { isLast = false; }
            for (var i_2 = 1; i_2 < depth; ++i_2) {
                if (flags[i_2]) {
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
        })(this, flags));
    };
    NAryTree.prototype.isRoot = function () {
        return this.closestAscendant() === null;
    };
    NAryTree.prototype.isLeaf = function () {
        return this.closestDescendants().length == 0;
    };
    NAryTree.prototype.breadthFirstSearch = function (callback) {
        var breadthFirstSearch;
        breadthFirstSearch = U.define(function (f) { return function (tree, breadthFirstSearch) {
            if (breadthFirstSearch === void 0) { breadthFirstSearch = f(); }
            var doBreak = false;
            var trees = new Vector_1.VectorES6([tree]);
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
        depthFirstSearch = U.define(function (f) { return function (tree, depthFirstSearch) {
            if (depthFirstSearch === void 0) { depthFirstSearch = f(); }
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
            depthFirstSearch = U.trampoline_(function (depthFirstSearch, tree, cont) {
                if (cont === void 0) { cont = function (doBreak) { return doBreak; }; }
                if (tree.isNull()) {
                    return cont(false);
                }
                var doBreak = callback(tree);
                if (doBreak) {
                    return cont(doBreak);
                }
                var makeCont;
                makeCont = function (doBreak) { return doBreak; };
                makeCont = U.apply(makeCont)(function (makeCont) { return function (cont) { return makeCont(cont); }; });
                var children = tree.closestDescendants();
                var _loop_1 = function (i, n) {
                    var child = children[i];
                    makeCont = U.apply(makeCont)(function (makeCont) { return function (cont) { return makeCont(function (doBreak) {
                        if (doBreak)
                            return cont(doBreak);
                        return depthFirstSearch(child, cont);
                    }); }; });
                };
                for (var i = 0, n = children.length; i ^ n; i++) {
                    _loop_1(i, n);
                }
                return makeCont(cont)(doBreak);
            });
            return depthFirstSearch(tree);
        };
        return depthFirstSearch(this);
    };
    NAryTree.prototype.isNull = function () {
        throw new Error("NAryTree.prototype.isNull is not implemented.");
    };
    NAryTree.prototype.toLabel = function () {
        if (this.isNull()) {
            return 'null';
        }
        throw new Error("NAryTree.prototype.toLabel is not implemented.");
    };
    NAryTree.prototype.closestAscendant = function () {
        throw new Error("NAryTree.prototype.closestAscendant is not implemented.");
    };
    NAryTree.prototype.closestDescendants = function () {
        throw new Error("NAryTree.prototype.closestDescendants is not implemented.");
    };
    return NAryTree;
});
exports.NAryTreeMixin = NAryTreeMixin;
var NAryTree = (function () {
    var NAryTree;
    var NAryTreeBase = new C.Class(function () { });
    NAryTreeBase.prototype.newNAryTree = function () { return new NAryTree; };
    NAryTreeBase.prototype.newFluent = function () { return new Fluent_1.Fluent; };
    NAryTree = (C.mix(NAryTreeBase)
        .with(NAryTreeMixin, Fluent_1.FluentMixin)
        .Class());
    var reflect;
    reflect = function (NAryTree) { return (NAryTree.mutate(function (NAryTree) {
        NAryTree.prototype.closestDescendants = U.apply(NAryTree.prototype.closestDescendants)(function (closestDescendants) { return (function () {
            return new C.Fn(closestDescendants).apply(this, []).reverse();
        }); });
    })); };
    return P.Object.assign(NAryTree, {
        reflect: reflect,
    });
})();
exports.NAryTree = NAryTree;
var NAryTreeAlias = NAryTree;
