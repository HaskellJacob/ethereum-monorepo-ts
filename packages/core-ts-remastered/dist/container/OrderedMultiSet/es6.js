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
exports.OrderedMultiSet = void 0;
var data_structure_1 = require("lib/data-structure");
var $ = __importStar(require("lib/$"));
var OrderedMultiSetInternalKeys = {
    rootNode: Symbol(),
    size: Symbol(),
    recentHint: Symbol(),
};
var _ = OrderedMultiSetInternalKeys;
var OrderedMultiSet = /** @class */ (function () {
    function OrderedMultiSet(values) {
        var _this = this;
        this[_a] = null;
        this[_b] = 0;
        this[_c] = null;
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
                        throw new Error;
                    }
                }
                else {
                    hintNode = rootNode;
                }
                node = hintNode.insert(value);
            }
            else {
                node = rootNode = _this[_.rootNode] = new ((0, data_structure_1.AVLTreeExtension_Duplication)())(value);
            }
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
                _this[_.size] -= node.localSize();
            return node;
        });
        this.inorderIterator = (function () {
            var rootNode = _this[_.rootNode];
            if (rootNode) {
                return rootNode.inorderIterator();
            }
            return new $.Iterator.ES6(function () { return null; }, null).skip();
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
        });
        if (values) {
            values.forEach(function (value) { _this.insert(value); });
        }
    }
    var _a, _b, _c;
    _a = _.rootNode, _b = _.size, _c = _.recentHint;
    OrderedMultiSet.clone = (function () {
        var NextOrderedMultiSet = /** @class */ (function (_super) {
            __extends(class_1, _super);
            function class_1() {
                return _super !== null && _super.apply(this, arguments) || this;
            }
            return class_1;
        }(OrderedMultiSet));
        return NextOrderedMultiSet;
    });
    return OrderedMultiSet;
}());
exports.OrderedMultiSet = OrderedMultiSet;
exports.default = OrderedMultiSet;
