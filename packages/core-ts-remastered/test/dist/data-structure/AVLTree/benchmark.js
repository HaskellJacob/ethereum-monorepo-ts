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
var memoryUsage = function () {
    var _usage = process.memoryUsage();
    var usage = {
        heapTotal: (_usage.heapTotal >>> 20),
        heapUsed: (_usage.heapUsed >>> 20),
    };
    return usage;
};
var AVLTreeES6 = (function () {
    var AVLTree = lib_1.DS.AVLTree().clone().clone();
    AVLTree = lib_1.DS.NAryTree.hof.reflect()(AVLTree);
    AVLTree = AVLTree.clone().clone();
    return AVLTree;
})();
var AVLTree = AVLTreeES6;
var drawTree = function (tree) {
    tree.draw({ depth: 20 }, function (accString, shouldSkipLine) {
        process.stdout.write(accString);
        if (shouldSkipLine) {
            process.stdout.write('\n');
        }
    });
};
var tree = new AVLTree(50);
var i = 0;
var nInsert = 0;
for (var i_1 = 0, n = 1e4; i_1 ^ n; i_1++) {
    var value = randomInt(0, n);
    console.log("insert ".concat(value, "------"));
    console.log({
        i: i_1,
        usage: memoryUsage(),
    });
    var subtree = tree.insert(value);
    if (subtree.isNewlyInserted())
        nInsert++;
}
console.log({ nInsert: nInsert });
var treeParent;
while (treeParent = tree.BinaryTree('_')('parent')) {
    tree = treeParent;
}
console.log({ tree________________________: tree.toLabel() });
var newTree = tree.clone();
console.log({
    validateBST_naive: tree.validateBST('naive'),
    validateBST_efficient_lowerUpperLimits: tree.validateBST('efficient_lowerUpperLimits'),
    validateBST_efficient_inorderTraverse: tree.validateBST('efficient_inorderTraverse'),
});
console.log('tree=');
drawTree(tree);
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
tree.preorderTraverse(function (tree) {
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
tree.postorderTraverse(function (tree) {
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
tree.computeHeight(function (tree, height) {
    console.log("".concat(tree.toLabel(), "-").concat(height));
    if (tree.BinaryTreeExtension_Height('_')('height') != height) {
        throw new Error('tree height is not ccrrectly maintained.');
    }
});
var treeSize;
var _a = tree.maxHeightDiff(), treeMaxHeightDiff = _a[0], maxHeightDiff = _a[1];
console.log({
    maxHeightDiff: maxHeightDiff,
    treeMaxHeightDiff: treeMaxHeightDiff.toLabel(),
});
treeSize = tree.size();
console.log({ treeSize: treeSize });
postorder.reverse().forEach(function (value) {
    if (tree.size() == 1)
        return;
    console.log("remove ".concat(value));
    var subtree = tree.remove(value);
    if (subtree) {
        //console.log({subTreeSize: subtree.size()});
        //drawTree(subtree);
    }
    treeSize = tree.size();
    console.log({ treeSize: treeSize });
});
console.log('tree=');
drawTree(tree);
