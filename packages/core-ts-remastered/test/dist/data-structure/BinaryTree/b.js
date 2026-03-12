"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var BinaryTree = lib_1.DS.BinaryTree().clone();
for (var i = 0; i ^ 4; i++) {
    if (i % 2 == 1) {
        console.log('---------reset---------');
        BinaryTree = lib_1.DS.BinaryTree().clone().clone();
        //BinaryTree = BinaryTree.clone();
    }
    else {
        console.log('---------reflect---------');
        lib_1.DS.NAryTree.hof.reflect()(BinaryTree);
    }
    var treeA = new BinaryTree('A');
    var treeB = new BinaryTree('B');
    var treeC = new BinaryTree('C');
    var treeD = new BinaryTree('D');
    var treeE = new BinaryTree('E');
    var treeF = new BinaryTree('F');
    var treeG = new BinaryTree('G');
    var treeH = new BinaryTree('H');
    var treeI = new BinaryTree('I');
    treeB.setLeft(treeA);
    treeD.setLeft(treeC);
    treeD.setRight(treeE);
    treeB.setRight(treeD);
    treeF.setLeft(treeB);
    treeF.setRight(treeG);
    treeI.setLeft(treeH);
    treeG.setRight(treeI);
    var newTree = treeF.clone();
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
}
