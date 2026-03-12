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
var D = __importStar(require("lib/DataStructure"));
var Test_1 = require("@packages/unit-test/Test");
var randomInt = (function (min, max) {
    if (max < min) {
        throw new Error('a valid pair of min and max is required.');
    }
    else if (min < max) {
        var n = max - min + 1;
        return min + Math.min(Math.floor(Math.random() * n), n - 1);
    }
    else {
        return min;
    }
});
var drawTree = function (tree) {
    tree.draw({}, function (accString, shouldSkipLine) {
        process.stdout.write(accString);
        if (shouldSkipLine) {
            process.stdout.write('\n');
        }
    });
};
var log = function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    console.log.apply(console, args);
};
var promise = Promise.resolve();
drawTree = function (tree) {
    tree.draw({}, function (accString, shouldSkipLine) {
        promise = promise.then(function () {
            process.stdout.write(accString);
            if (shouldSkipLine) {
                process.stdout.write('\n');
            }
        });
        promise = promise.then(function () { return new Promise(function (r) { return setTimeout(r, 1); }); });
    });
};
log = function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    promise = promise.then(function () {
        console.log.apply(console, args);
    });
};
promise = promise.catch(console.error);
new Test_1.Test()('AVLTree', function (_) {
    var AVLTree0 = D.AVLTree();
    AVLTree0 = D.NAryTree.reflect(AVLTree0);
    var tree = new AVLTree0(50);
    var subtree = null;
    var values = [];
    if (values.length == 0) {
        for (var i_1 = 1; i_1 < 3e1; i_1++) {
            var value = i_1;
            subtree = tree.insert(value);
            values.push(value);
        }
    }
    else {
        for (var i_2 = 0, n = values.length; i_2 ^ n; i_2++) {
            var value = values[i_2];
            subtree = tree.insert(value);
        }
    }
    log(values);
    tree.breadthFirstSearch(function (tree) {
        log("breadth-first: ".concat(tree.toLabel()));
        return false;
    });
    tree.depthFirstSearch(function (tree) {
        log("depth-first: ".concat(tree.toLabel()));
        return false;
    });
    tree.inorderTraverse_(function (tree) {
        log("inorderTraverse_: ".concat(tree.toLabel()));
        if (tree.BinaryTree('value') > 18)
            return true;
        return false;
    });
    var newTree = tree.clone();
    //let newTree0 = newTree.clone();
    var isValid = true;
    if (subtree) {
        /*subtree.transplant(newTree);
        newTree.max().transplant(newTree0);
        newTree0.balance();*/
    }
    var isPreorderEqual = true;
    (function () {
        //tree.rotateLeft();
        tree.rotateRight();
        isPreorderEqual = false;
    });
    _.test("tree.equal(newTree) == ".concat(isPreorderEqual), function (_) {
        _.assert(tree.equal(newTree) == isPreorderEqual, "tree.equal(newTree) == ".concat(isPreorderEqual));
    });
    _.test("tree.inorderEqual(newTree)", function (_) {
        _.assert(tree.inorderEqual(newTree), "tree.inorderEqual(newTree)");
    });
    _.test("tree.preorderEqual(newTree) == ".concat(isPreorderEqual), function (_) {
        _.assert(tree.preorderEqual(newTree) == isPreorderEqual, "tree.preorderEqual(newTree) == ".concat(isPreorderEqual));
    });
    _.test("tree.postorderEqual(newTree) == ".concat(isPreorderEqual), function (_) {
        _.assert(tree.postorderEqual(newTree) == isPreorderEqual, "tree.postorderEqual(newTree) == ".concat(isPreorderEqual));
    });
    _.test("tree.validateBST()", function (_) {
        var isValidBST_naive = tree.validateBST('naive');
        var isValidBST_efficient_lowerUpperLimits = tree.validateBST('efficient_lowerUpperLimits');
        var isValidBST_efficient_inorderTraverse = tree.validateBST('efficient_inorderTraverse');
        log({
            isValidBST_naive: isValidBST_naive,
            isValidBST_efficient_lowerUpperLimits: isValidBST_efficient_lowerUpperLimits,
            isValidBST_efficient_inorderTraverse: isValidBST_efficient_inorderTraverse,
        });
        _.assert(isValidBST_naive == isValid && isValidBST_efficient_lowerUpperLimits == isValid && isValidBST_efficient_inorderTraverse == isValid, "isValidBST_naive == isValid && isValidBST_efficient_lowerUpperLimits == isValid && isValidBST_efficient_inorderTraverse == isValid");
    });
    _.test("tree.validateHeight()", function (_) {
        var isValidHeight = tree.validateHeight();
        log({ isValidHeight: isValidHeight });
        _.assert(isValidHeight, "isValidHeight");
    });
    _.test("tree.isBalanced()", function (_) {
        var isBalanced = tree.isBalanced();
        log({ isBalanced: isBalanced });
        //_.assert(isBalanced, `isBalanced`);
    });
    log('tree=');
    drawTree(tree);
    tree.inorderTraverse(function (tree) {
        log(tree.toLabel());
        var subtree = newTree.find(tree.BinaryTree('value'));
        if (subtree) {
            log("".concat(tree.toLabel(), " is found in the clone."));
        }
        else {
            log("".concat(tree.toLabel(), " is not found in the clone."));
        }
    });
    log('');
    log('newTree=');
    drawTree(newTree);
    var i = 5, deleteCount = 5;
    var deleteValues = values.slice(i, i + deleteCount);
    deleteValues.forEach(function (value) {
        var subtree = tree.remove(value);
        if (subtree) {
            log("".concat(value, " is removed."));
            drawTree(subtree);
        }
    });
    log('tree=');
    drawTree(tree);
    tree.computeHeight(function (tree, height) {
        log("".concat(tree.toLabel(), "-").concat(height));
    });
    log('');
    log('newTree=');
    drawTree(newTree);
    newTree.computeHeight(function (tree, height) {
        log("".concat(tree.toLabel(), "-").concat(height));
    });
    var valueToFind = 9;
    if (tree.find(valueToFind)) {
        log("value ".concat(valueToFind, " is found."));
    }
    else {
        log("value ".concat(valueToFind, " is not found."));
    }
});
