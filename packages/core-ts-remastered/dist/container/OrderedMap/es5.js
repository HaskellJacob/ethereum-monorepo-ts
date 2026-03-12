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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderedMap = void 0;
var data_structure_1 = require("lib/data-structure");
var $ = __importStar(require("lib/$"));
var OrderedMapInternalKeys = {
    rootNode: Symbol(),
    size: Symbol(),
};
var _ = OrderedMapInternalKeys;
var OrderedMap = (function OrderedMapThunk() {
    var OrderedMap;
    OrderedMap = $.Constructor(function (pairs) {
        var _this = this;
        if (pairs) {
            pairs.forEach(function (pair) { _this.insert.apply(_this, pair); });
        }
    });
    OrderedMap.prototype.constructor = OrderedMap;
    OrderedMap.prototype[_.rootNode] = null;
    OrderedMap.prototype[_.size] = 0;
    OrderedMap.prototype.rootNode = function () {
        return this[_.rootNode];
    };
    OrderedMap.prototype.size = function () {
        return this[_.size];
    };
    OrderedMap.prototype.containNode = function (node) {
        var currentNode = node;
        while (currentNode && currentNode !== this[_.rootNode]) {
            currentNode = currentNode.BinaryTree('_')('parent');
        }
        return !!currentNode;
    };
    OrderedMap.prototype.insert = function (key, value, hintNode) {
        if (hintNode === void 0) { hintNode = this[_.rootNode]; }
        var rootNode = this[_.rootNode];
        var node;
        if (rootNode) {
            if (hintNode) {
                if (!(this.containNode(hintNode)) ||
                    !(hintNode.findInsertionRange().contain([key, value]))) {
                    console.log({
                        range: "".concat(hintNode.findInsertionRange())
                    });
                    throw new Error;
                }
            }
            else {
                hintNode = rootNode;
            }
            node = hintNode.insert([key, value]);
        }
        else {
            node = rootNode = this[_.rootNode] = OrderedMap.static.newNode(key, value);
        }
        if (node.isNewlyInserted())
            this[_.size]++;
        return node;
    };
    OrderedMap.prototype.erase = function (key, hintNode) {
        if (hintNode === void 0) { hintNode = this[_.rootNode]; }
        var rootNode = this[_.rootNode];
        var node = null;
        if (rootNode) {
            if (hintNode) {
                if (!this.containNode(hintNode)) {
                    throw new Error;
                }
            }
            else {
                hintNode = rootNode;
            }
            if (hintNode.isLeaf())
                (node = this[_.rootNode], this[_.rootNode] = null);
            else
                node = hintNode.remove(OrderedMap.static.newKeyPair(key));
        }
        if (node)
            this[_.size]--;
        return node;
    };
    OrderedMap.prototype.inorderIterator = function () {
        var rootNode = this[_.rootNode];
        if (rootNode) {
            return rootNode.inorderIterator();
        }
        return new $.Iterator.ES6(function () { return null; }, null).skip();
        var inorderTraverse;
        inorderTraverse = $.Iterator.Y(function (inorderTraverse) { return function (node, acc, cont, brk) {
            if (acc === void 0) { acc = node; }
            if (cont === void 0) { cont = function (_) { return _; }; }
            if (brk === void 0) { brk = false; }
            if (brk)
                return 0 ||
                    new $.Iterator.ES6(function () { return cont(acc); }, acc).skip();
            if (node) {
                var nextNode_1 = node.inorderSuccessor();
                return 0 ||
                    new $.Iterator.ES6(function () { return inorderTraverse(nextNode_1, nextNode_1 || acc, cont, !nextNode_1); }, node);
            }
            return 0 ||
                new $.Iterator.ES6(function () { return inorderTraverse(node, acc, cont, true); }, acc).skip();
        }; });
        //return inorderTraverse(this.rootNode ? this.rootNode.inorderMin() : null);
        inorderTraverse = $.Iterator.Y(function (inorderTraverse) { return function (node, acc, cont, brk) {
            if (acc === void 0) { acc = node; }
            if (cont === void 0) { cont = function (_) { return _; }; }
            if (brk === void 0) { brk = false; }
            if (brk)
                return 0 ||
                    new $.Iterator.ES6(function () { return cont(acc); }, acc).skip();
            if (node) {
                cont = $.applyL(cont)(function (cont) { return function (acc) { return (new $.Iterator.ES6(function () { return inorderTraverse(node.BinaryTree('_')('right'), acc, cont); }, acc).skip()); }; });
                cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = node,
                    new $.Iterator.ES6(function () { return inorderTraverse(node, acc, cont, true); }, acc)); }; });
                cont = $.applyL(cont)(function (cont) { return function (acc) { return (new $.Iterator.ES6(function () { return inorderTraverse(node.BinaryTree('_')('left'), acc, cont); }, acc).skip()); }; });
                return 0 ||
                    new $.Iterator.ES6(function () { return inorderTraverse(node, acc, cont, true); }, acc).skip();
            }
            return 0 ||
                new $.Iterator.ES6(function () { return inorderTraverse(node, acc, cont, true); }, acc).skip();
        }; });
        return inorderTraverse(this[_.rootNode]);
    };
    OrderedMap.prototype.iterate
        = OrderedMap.prototype.iterator
            = OrderedMap.prototype.inorderIterator;
    OrderedMap.prototype.forEach = function (callback) {
        var _this = this;
        var rootNode = this[_.rootNode];
        if (rootNode) {
            rootNode.inorderTraverse(function (node) {
                callback.apply(void 0, __spreadArray(__spreadArray([], (node.BinaryTree('_')('value')), false), [_this], false));
            });
        }
    };
    OrderedMap.prototype.sizeIterator = function () {
        var rootNode = this[_.rootNode];
        if (rootNode) {
            return rootNode.sizeIterator();
        }
        var acc = [0, null, 0];
        return new $.Iterator.ES6(function () { return acc; }, acc);
        //
        var size;
        size = $.Iterator.Y(function (size) { return function (node, acc, cont, brk) {
            if (acc === void 0) { acc = [0, node, 0]; }
            if (cont === void 0) { cont = function (_) { return _; }; }
            if (brk === void 0) { brk = false; }
            if (brk)
                return 0 ||
                    new $.Iterator.ES6(function () { return cont(acc); }, acc).skip();
            if (node) {
                var depth_1 = acc[2];
                cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = [acc[0], acc[1], depth_1 + 1],
                    new $.Iterator.ES6(function () { return size(node.BinaryTree('_')('right'), acc, cont); }, acc).skip()); }; });
                cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = [acc[0], acc[1], depth_1 + 1],
                    new $.Iterator.ES6(function () { return size(node.BinaryTree('_')('left'), acc, cont); }, acc).skip()); }; });
                cont = $.applyL(cont)(function (cont) { return function (acc) { return (acc = [acc[0] + 1, node, depth_1],
                    new $.Iterator.ES6(function () { return size(node, acc, cont, true); }, acc)); }; });
            }
            return 0 ||
                new $.Iterator.ES6(function () { return size(node, acc, cont, true); }, acc).skip();
        }; });
        return size(this[_.rootNode]);
    };
    OrderedMap.prototype.find = function (key, hintNode) {
        if (hintNode === void 0) { hintNode = this[_.rootNode]; }
        var rootNode = this[_.rootNode];
        var node = null;
        if (rootNode) {
            if (hintNode) {
                if (!this.containNode(hintNode)) {
                    throw new Error;
                }
            }
            else {
                hintNode = rootNode;
            }
            node = hintNode.find(OrderedMap.static.newKeyPair(key));
        }
        return node;
    };
    OrderedMap.clone = OrderedMapThunk;
    OrderedMap.static = {
        less: function (_a, _b) {
            var key0 = _a[0];
            var key1 = _b[0];
            return key0 < key1;
        },
        Node: (function () {
            var Node = (0, data_structure_1.AVLTree)();
            Node.prototype.less = function () { return $.Function.clone(OrderedMap.static.less); };
            return 0 ||
                Node;
        })(),
        newNode: (function (key, value) {
            var node = new (OrderedMap.static.Node)(OrderedMap.static.newPair(key, value));
            return 0 ||
                node;
        }),
        newPair: function (key, value) { return [key, value]; },
        newKeyPair: function (key) { return OrderedMap.static.newPair(key, $.placeholder()); },
    };
    return OrderedMap;
})();
exports.OrderedMap = OrderedMap;
exports.default = OrderedMap;
