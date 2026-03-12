"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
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
var BinaryTreeES6 = (function () {
    var BinaryTree = lib_1.DS.BinarySearchTree().clone().clone();
    //BinaryTree = DS.NAryTree.hof.reflect(BinaryTree);
    BinaryTree.prototype.new = function (value) { return new BinaryTreeES6(value); };
    return BinaryTree;
})();
var BinarySearchTree0 = BinaryTreeES6;
var tree = new BinarySearchTree0(50);
var i = 0;
var values = [
    25,
    75, 70, 80, 100, 90, 85, 105, 88, 101,
    35, 40, 10, 15, 13
];
values = [];
for (var i_1 = 0; i_1 ^ 1e2; i_1++) {
    values.push(randomInt(0, 1e4));
}
values.forEach(function (value) {
    tree.insert(value);
});
var newTree = tree.clone();
//tree.transplant(newTree);
console.log({
    validateBST: newTree.validateBST('efficient_lowerUpperLimits')
});
console.log('tree=');
tree.draw({}, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
console.log('inorder walk');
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
console.log('preorder walk');
var preorderTree = tree.preorderMin();
newTree.preorderTraverse(function (tree) {
    console.log(tree.BinaryTree('_')('value'));
    if (!preorderTree || !tree.shallowEqual(preorderTree)) {
        throw new Error('preorder fails');
    }
    preorderTree = preorderTree.preorderSuccessor();
});
console.log('reverse preorder walk');
preorderTree = tree.preorderMax();
while (preorderTree) {
    console.log(preorderTree.BinaryTree('_')('value'));
    preorderTree = preorderTree.preorderPredecessor();
}
console.log('');
console.log('postorder walk');
var postorder = [];
var postorderTree = tree.postorderMin();
newTree.postorderTraverse(function (tree) {
    var value = tree.BinaryTree('_')('value');
    console.log(value);
    if (!postorderTree || !tree.shallowEqual(postorderTree)) {
        throw new Error('postorder fails');
    }
    postorderTree = postorderTree.postorderSuccessor();
    postorder.push(value);
});
console.log('reverse postorder walk');
i = postorder.length - 1;
postorderTree = tree.postorderMax();
while (postorderTree) {
    console.log(postorderTree.BinaryTree('_')('value'));
    if (postorderTree.BinaryTree('_')('value') != postorder[i--])
        throw new Error('reverse postorder fails');
    postorderTree = postorderTree.postorderPredecessor();
}
console.log('');
console.log('newTree=');
newTree.draw({}, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
