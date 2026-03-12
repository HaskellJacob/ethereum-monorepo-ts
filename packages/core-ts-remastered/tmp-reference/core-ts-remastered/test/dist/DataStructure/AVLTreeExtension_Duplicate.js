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
var BinaryTreeES5 = function () {
    var BinaryTree = D.AVLTreeExtension_Duplicate().clone().clone();
    BinaryTree = D.NAryTree.reflect(BinaryTree);
    BinaryTree.prototype.newBinaryTree = function (value) { return new (BinaryTreeES5())(value); };
    return BinaryTree;
};
var BinaryTreeES6 = (function () {
    var BinaryTree = D.AVLTreeExtension_Duplicate_ES6.clone().clone();
    BinaryTree = D.BinaryTreeES6.identity(BinaryTree);
    BinaryTree = D.NAryTreeES6.reflect(BinaryTree);
    BinaryTree.prototype.newBinaryTree = function (value) { return new BinaryTreeES6(value); };
    return BinaryTree;
})();
var AVLTree0 = {
    0: BinaryTreeES6,
    1: BinaryTreeES5()
}[1];
var drawTree = function (tree) {
    tree.draw({}, function (accString, shouldSkipLine) {
        process.stdout.write(accString);
        if (shouldSkipLine) {
            process.stdout.write('\n');
        }
    });
};
var tree = new AVLTree0(50);
tree.setValue(-50);
var values = [];
values = [
    67, 37, 18, 23, 86, 45, 55,
    75, 35, 65, 99, 1, 20, 80,
    60, 9, 94, 71, 6
];
if (values.length == 0) {
    for (var i_1 = 1; i_1 < 20; i_1++) {
        var value = randomInt(1, 1e2);
        var subtree = tree.insert(value);
        values.push(value);
    }
}
else {
    for (var i_2 = 0, n = values.length; i_2 ^ n; i_2++) {
        var value = values[i_2];
        var subtree = tree.insert(value);
    }
}
console.log(values);
var newTree = tree.clone();
var rotateSubtree = tree.find(67);
if (rotateSubtree) {
    var newRoot = rotateSubtree.rotateRight();
    console.log('newRoot=');
    drawTree(newRoot);
}
else {
    throw new Error('a');
}
console.log('tree=');
drawTree(tree);
console.log('preorder');
var preorderValues = new D.VectorES6();
var preorderPointer = tree.preorderMin();
tree.preorderTraverse(function (tree) {
    console.log(tree.BinaryTree('value'));
    if (!preorderPointer || tree.BinaryTree('value') !== preorderPointer.BinaryTree('value')) {
        throw new Error('preorderSuccessor is incorrected.');
    }
    preorderValues.push(tree.BinaryTree('value'));
    preorderPointer = preorderPointer.preorderSuccessor();
});
preorderPointer = tree.preorderMax();
console.log('reversed');
var reversedPreorderValues = new D.VectorES6();
while (preorderPointer) {
    console.log(preorderPointer.BinaryTree('value'));
    reversedPreorderValues.push(preorderPointer.BinaryTree('value'));
    preorderPointer = preorderPointer.preorderPredecessor();
}
console.log({
    isEqual: preorderValues.reverse().equal(reversedPreorderValues),
});
console.log('postorder');
tree.postorderTraverse(function (tree) {
    console.log(tree.BinaryTree('value'));
});
console.log('inorder');
tree.inorderTraverse(function (tree) {
    console.log(tree.toLabel());
    var subtree = newTree.find(tree.BinaryTree('value'));
    if (subtree) {
        console.log("".concat(tree.toLabel(), " is found in the clone."));
    }
    else {
        console.log("".concat(tree.toLabel(), " is not found in the clone."));
    }
});
console.log('');
console.log('newTree=');
drawTree(newTree);
var i = 5, deleteCount = 5;
var deleteValues = values.slice(i, i + deleteCount);
deleteValues.forEach(function (value) {
    var subtree = tree.remove(value);
    if (subtree) {
        console.log("".concat(value, " is removed."));
        drawTree(subtree);
    }
});
drawTree(tree);
tree.computeHeight(function (tree, height) {
    console.log("".concat(tree.toLabel(), "-").concat(height));
});
console.log('');
drawTree(newTree);
newTree.computeHeight(function (tree, height) {
    console.log("".concat(tree.toLabel(), "-").concat(height));
});
