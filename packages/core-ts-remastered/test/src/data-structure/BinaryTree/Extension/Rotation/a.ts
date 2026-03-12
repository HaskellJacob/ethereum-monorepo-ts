import {
  T,
  $,
  DS,
} from 'lib'

let BinaryTreeES6 = (function () {
  let BinaryTree = DS.BinaryTreeExtension_Rotation().clone().clone();
  //BinaryTree = DS.NAryTree.hof.reflect(BinaryTree);
  BinaryTree.prototype.new = value => new BinaryTreeES6(value);
  return BinaryTree;
})();

let BinaryTree0 = BinaryTreeES6;

let treeA = new BinaryTree0('A');
let treeB = new BinaryTree0('B');
let treeC = new BinaryTree0('C');
let treeD = new BinaryTree0('D');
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
let left = newTree.BinaryTree('_')('left');
console.log({
  root: newTree.toLabel(),
  left: left!.toLabel()
})
newTree.rotateRight();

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

left = newTree.BinaryTree('_')('left');
console.log({
  root: newTree.toLabel(),
  left: left!.toLabel()
})
newTree.rotateLeft();

newTree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});