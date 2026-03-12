"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var BinaryTreeES6 = (function () {
    var BinaryTree = lib_1.DS.BinaryTreeExtension_Duplication().clone().clone();
    //BinaryTree = DS.NAryTree.hof.reflect(BinaryTree);
    BinaryTree.prototype.new = function (value) { return new BinaryTreeES6(value); };
    return BinaryTree;
})();
var BinaryTree0 = BinaryTreeES6;
//let BinaryTree0 = BinaryTreeES5<T.String>();
var treeA = new BinaryTree0('A');
['Apple', 'Andy'].forEach(function (value) { return treeA.setValue(value); });
var treeB = new BinaryTree0('B');
var treeC = new BinaryTree0('C');
var treeD = new BinaryTree0('D');
['Dog', 'Death'].forEach(function (value) { return treeD.setValue(value); });
var treeE = new BinaryTree0('E');
var treeF = new BinaryTree0('F');
var treeG = new BinaryTree0('G');
var treeH = new BinaryTree0('H');
var treeI = new BinaryTree0('I');
treeB.setLeft(treeA);
treeD.setLeft(treeC);
treeD.setRight(treeE);
treeB.setRight(treeD);
treeF.setLeft(treeB);
treeF.setRight(treeG);
treeI.setLeft(treeH);
treeG.setRight(treeI);
var tree = treeF;
var newTree = tree.clone();
console.log({ size: tree.size() });
//treeH.transplant(newTree);
treeF.draw({}, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
treeF.inorderTraverse(function (tree) {
    console.log(tree.toLabel());
});
console.log('');
newTree.draw({}, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
newTree.inorderTraverse(function (tree) {
    console.log(tree.toLabel());
});
