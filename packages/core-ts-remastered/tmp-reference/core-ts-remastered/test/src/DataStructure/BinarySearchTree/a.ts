import * as D from 'lib/DataStructure'
import * as T from 'lib/Type'

let BinaryTreeES5 = <TValue = T.Any>() => {
  let BinaryTree = D.BinarySearchTree<TValue>().clone().clone();
  BinaryTree = D.NAryTree.reflect(BinaryTree);
  BinaryTree.prototype.newBinaryTree = value => new (BinaryTreeES5<typeof value>())(value);
  return BinaryTree;
};
let BinaryTreeES6 = (function () {
  let BinaryTree = D.BinarySearchTreeES6.clone().clone();
  BinaryTree = D.BinaryTreeES6.identity(BinaryTree);
  BinaryTree = D.NAryTreeES6.reflect(BinaryTree);
  BinaryTree.prototype.newBinaryTree = value => new BinaryTreeES6(value);
  return BinaryTree;
})();

let BinarySearchTree0 = {
  0: BinaryTreeES6,
  1: BinaryTreeES5<T.Int>()
}[0];

let tree = new BinarySearchTree0(50);

let values = [
  25,
  75, 70, 80, 100, 90, 85, 105, 88, 101,
  35, 40, 10, 15, 13
];
values.forEach(value => {
  tree.insert(value);
});

let newTree = tree.clone();
//tree.transplant(newTree);

console.log('tree=');
tree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

console.log('inorder walk');
tree.inorderTraverse(tree => {
  console.log(tree.toLabel());
  let subtree = newTree.find(tree.BinaryTree('value'));
  if (subtree) {
    console.log(`${tree.toLabel()} is found in the clone.`);
  } else {
    console.log(`${tree.toLabel()} is not found in the clone.`);
  }
});
console.log('');

console.log('preorder walk');
let preorderTree: D.BinarySearchTree<T.Int> | null = tree.preorderMin();
newTree.preorderTraverse(tree => {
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
let postorderTree: D.BinarySearchTree<T.Int> | null = tree.postorderMin();
newTree.postorderTraverse(tree => {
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
newTree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});