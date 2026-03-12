"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var randomInt = (function (min, max) {
    if (max < min) {
        throw new Error('a valid pair of min and max is required.');
    }
    else if (min < max) {
        var n_1 = max - min + 1;
        return min + Math.min(Math.floor(Math.random() * n_1), n_1 - 1);
    }
    else {
        return min;
    }
});
var AVLTreeES6 = (function () {
    var BinaryTree = lib_1.DS.AVLTree().clone().clone();
    //BinaryTree = DS.NAryTree.hof.reflect(BinaryTree);
    return BinaryTree;
})();
var AVLTree = AVLTreeES6;
var drawTree = function (tree) {
    tree.draw({}, function (accString, shouldSkipLine) {
        process.stdout.write(accString);
        if (shouldSkipLine) {
            process.stdout.write('\n');
        }
    });
};
var tree = new AVLTree(50);
var valueFind = -1;
var n = 1e2;
var iFind = randomInt(0, n);
var values = [];
values = [
    67, 37, 18, 23, 86, 45, 55,
    75, 35, 65, 99, 1, 20, 80,
    60, 9, 94, 71, 6
];
for (var i_1 = 0; i_1 ^ n; i_1++) {
    var value = randomInt(0, n);
    if (i_1 == iFind)
        valueFind = value;
    values.push(value);
}
if (values.length == 0) {
    for (var i_2 = 1; i_2 < 20; i_2++) {
        var value = randomInt(1, 1e2);
        var subtree_1 = tree.insert(value);
        values.push(value);
    }
}
else {
    for (var i_3 = 0, n_2 = values.length; i_3 ^ n_2; i_3++) {
        var value = values[i_3];
        var subtree_2 = tree.insert(value);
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
var subtree = tree.find(valueFind);
console.log("find value ".concat(valueFind));
if (subtree) {
    drawTree(subtree);
    var insertionRange = subtree.findInsertionRange();
    console.log({
        insertionRange: [insertionRange.min, insertionRange.max]
    });
}
if (1)
    throw new Error('stop here intentionally..................');
console.log('preorder');
var preorderValues = new lib_1.DS.Array.ES6();
var preorderPointer = tree.preorderMin();
tree.preorderTraverse(function (tree) {
    console.log(tree.BinaryTree('_')('value'));
    if (!preorderPointer || tree.BinaryTree('_')('value') !== preorderPointer.BinaryTree('_')('value')) {
        throw new Error('preorderSuccessor is incorrected.');
    }
    preorderValues.push(tree.BinaryTree('_')('value'));
    preorderPointer = preorderPointer.preorderSuccessor();
});
preorderPointer = tree.preorderMax();
console.log('reversed');
var reversedPreorderValues = new lib_1.DS.Array.ES6();
while (preorderPointer) {
    console.log(preorderPointer.BinaryTree('_')('value'));
    reversedPreorderValues.push(preorderPointer.BinaryTree('_')('value'));
    preorderPointer = preorderPointer.preorderPredecessor();
}
console.log({
    isEqual: preorderValues.reverse().equal(reversedPreorderValues),
});
console.log('postorder');
tree.postorderTraverse(function (tree) {
    console.log(tree.BinaryTree('_')('value'));
});
console.log('inorder');
tree.inorderTraverse(function (tree) {
    console.log(tree.toLabel());
    var subtree = newTree.find(tree.BinaryTree('_')('value'));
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
var _a = tree.maxHeightDiff(), treeMaxHeightDiff = _a[0], maxHeightDiff = _a[1];
console.log({
    maxHeightDiff: maxHeightDiff,
    treeMaxHeightDiff: treeMaxHeightDiff.toLabel(),
});
console.log('');
drawTree(newTree);
newTree.computeHeight(function (tree, height) {
    console.log("".concat(tree.toLabel(), "-").concat(height));
});
