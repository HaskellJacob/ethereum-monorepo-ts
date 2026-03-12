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
    var BinaryTree = D.BinaryTreeExtension_Duplicate_Height_Rotation().clone().clone();
    BinaryTree = D.NAryTree.reflect(BinaryTree);
    BinaryTree.prototype.newBinaryTree = function (value) { return new (BinaryTreeES5())(value); };
    return BinaryTree;
};
var BinaryTreeES6 = (function () {
    var BinaryTree = D.BinaryTreeExtension_Duplicate_Height_Rotation_ES6.clone().clone();
    BinaryTree = D.BinaryTreeES6.identity(BinaryTree);
    BinaryTree = D.NAryTreeES6.reflect(BinaryTree);
    BinaryTree.prototype.newBinaryTree = function (value) { return new BinaryTreeES6(value); };
    return BinaryTree;
})();
var BinaryTree0 = {
    0: BinaryTreeES6,
    1: BinaryTreeES5()
}[1];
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
