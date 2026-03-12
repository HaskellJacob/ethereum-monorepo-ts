import * as D from 'lib/DataStructure'
import * as T from 'lib/Type'

let BinaryTreeES5 = <TValue = T.Any>() => {
  let BinaryTree = D.BinaryTreeExtension_Duplicate_Height_Rotation<TValue>().clone().clone();
  BinaryTree = D.NAryTree.reflect(BinaryTree);
  BinaryTree.prototype.newBinaryTree = value => new (BinaryTreeES5<typeof value>())(value);
  return BinaryTree;
};
let BinaryTreeES6 = (function () {
  let BinaryTree = D.BinaryTreeExtension_Duplicate_Height_Rotation_ES6.clone().clone();
  BinaryTree = D.BinaryTreeES6.identity(BinaryTree);
  BinaryTree = D.NAryTreeES6.reflect(BinaryTree);
  BinaryTree.prototype.newBinaryTree = value => new BinaryTreeES6(value);
  return BinaryTree;
})();

let BinaryTree0 = {
  0: BinaryTreeES6,
  1: BinaryTreeES5<T.String>()
}[1];

let treeA = new BinaryTree0('A');
['Apple', 'Andy'].forEach(value => treeA.setValue(value));
let treeB = new BinaryTree0('B');
let treeC = new BinaryTree0('C');
let treeD = new BinaryTree0('D');
['Dog', 'Death'].forEach(value => treeD.setValue(value));
let treeE = new BinaryTree0('E');
let treeF = new BinaryTree0('F');
let treeG = new BinaryTree0('G');
let treeH = new BinaryTree0('H');
let treeI = new BinaryTree0('I');

treeB.setLeft(treeA);
treeD.setLeft(treeC);
treeD.setRight(treeE);
treeB.setRight(treeD);
treeF.setLeft(treeB);
treeF.setRight(treeG);
treeI.setLeft(treeH);
treeG.setRight(treeI);

let newTree = treeF.clone();

//treeH.transplant(newTree);

treeF.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});
treeF.inorderTraverse(tree => {
  console.log(tree.toLabel());
});

console.log('');

newTree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});
newTree.inorderTraverse(tree => {
  console.log(tree.toLabel());
});