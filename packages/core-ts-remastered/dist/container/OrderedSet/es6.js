"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.OrderedSet = void 0;
var data_structure_1 = require("lib/data-structure");
var $ = __importStar(require("lib/$"));
var OrderedSetInternalKeys = {
    rootNode: Symbol(),
    size: Symbol(),
};
var _ = OrderedSetInternalKeys;
var OrderedSet = /** @class */ (function () {
    function OrderedSet(values) {
        var _this = this;
        this[_a] = null;
        this[_b] = 0;
        this.rootNode = (function () {
            return _this[_.rootNode];
        });
        this.size = (function () {
            return _this[_.size];
        });
        this.containNode = (function (node) {
            var currentNode = node;
            while (currentNode && currentNode !== _this[_.rootNode]) {
                currentNode = currentNode.BinaryTree('_')('parent');
            }
            return !!currentNode;
        });
        this.insert = (function (value, hintNode) {
            if (hintNode === void 0) { hintNode = _this[_.rootNode]; }
            var rootNode = _this[_.rootNode];
            var node;
            if (rootNode) {
                if (hintNode) {
                    if (!(_this.containNode(hintNode)) ||
                        !(hintNode.findInsertionRange().contain(value))) {
                        console.log({
                            range: "".concat(hintNode.findInsertionRange())
                        });
                        throw new Error;
                    }
                }
                else {
                    hintNode = rootNode;
                }
                node = hintNode.insert(value);
            }
            else {
                node = rootNode = _this[_.rootNode] = new ((0, data_structure_1.AVLTree)())(value);
            }
            if (node.isNewlyInserted())
                _this[_.size]++;
            return node;
        });
        this.erase = (function (value, hintNode) {
            if (hintNode === void 0) { hintNode = _this[_.rootNode]; }
            var rootNode = _this[_.rootNode];
            var node = null;
            if (rootNode) {
                if (hintNode) {
                    if (!_this.containNode(hintNode)) {
                        throw new Error;
                    }
                }
                else {
                    hintNode = rootNode;
                }
                if (hintNode.isLeaf())
                    (node = _this[_.rootNode], _this[_.rootNode] = null);
                else
                    node = hintNode.remove(value);
            }
            if (node)
                _this[_.size]--;
            return node;
        });
        this.inorderIterator = (function () {
            var rootNode = _this[_.rootNode];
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
            return inorderTraverse(_this[_.rootNode]);
        });
        this.iterator = this.inorderIterator;
        this.iterate = this.iterator;
        this.forEach = (function (callback) {
            var rootNode = _this[_.rootNode];
            if (rootNode) {
                rootNode.inorderTraverse(function (node) {
                    callback(node.BinaryTree('_')('value'), _this);
                });
            }
        });
        this.sizeIterator = (function () {
            var rootNode = _this[_.rootNode];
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
            return size(_this[_.rootNode]);
        });
        if (values) {
            values.forEach(function (value) { _this.insert(value); });
        }
    }
    var _a, _b;
    _a = _.rootNode, _b = _.size;
    OrderedSet.clone = (function () {
        var NextOrderedSet = /** @class */ (function (_super) {
            __extends(class_1, _super);
            function class_1() {
                return _super !== null && _super.apply(this, arguments) || this;
            }
            return class_1;
        }(OrderedSet));
        return NextOrderedSet;
    });
    return OrderedSet;
}());
exports.OrderedSet = OrderedSet;
exports.default = OrderedSet;
