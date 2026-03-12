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
var BinaryTreeES5 = function () {
    var BinaryTree = D.BinarySearchTree().clone().clone();
    BinaryTree = D.NAryTree.reflect(BinaryTree);
    BinaryTree.prototype.newBinaryTree = function (value) { return new (BinaryTreeES5())(value); };
    return BinaryTree;
};
var BinaryTreeES6 = (function () {
    var BinaryTree = D.BinarySearchTreeES6.clone().clone();
    BinaryTree = D.BinaryTreeES6.identity(BinaryTree);
    BinaryTree = D.NAryTreeES6.reflect(BinaryTree);
    BinaryTree.prototype.newBinaryTree = function (value) { return new BinaryTreeES6(value); };
    return BinaryTree;
})();
var BinarySearchTree0 = {
    0: BinaryTreeES6,
    1: BinaryTreeES5()
}[0];
var tree = new BinarySearchTree0(50);
var values = [
    25,
    75, 70, 80, 100, 90, 85, 105, 88, 101,
    35, 40, 10, 15, 13
];
values.forEach(function (value) {
    tree.insert(value);
});
var newTree = tree.clone();
//tree.transplant(newTree);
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
    var subtree = newTree.find(tree.BinaryTree('value'));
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
    console.log(tree.BinaryTree('value'));
    if (!preorderTree || !tree.shallowEqual(preorderTree)) {
        throw new Error('preorder fails');
    }
    preorderTree = preorderTree.preorderSuccessor();
});
console.log('reverse');
preorderTree = tree.preorderMax();
while (preorderTree) {
    console.log(preorderTree.BinaryTree('value'));
    preorderTree = preorderTree.preorderPredecessor();
}
console.log('');
console.log('postorder walk');
var postorderTree = tree.postorderMin();
newTree.postorderTraverse(function (tree) {
    console.log(tree.BinaryTree('value'));
    if (!postorderTree || !tree.shallowEqual(postorderTree)) {
        throw new Error('postorder fails');
    }
    postorderTree = postorderTree.postorderSuccessor();
});
console.log('reverse');
postorderTree = tree.postorderMax();
while (postorderTree) {
    console.log(postorderTree.BinaryTree('value'));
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
