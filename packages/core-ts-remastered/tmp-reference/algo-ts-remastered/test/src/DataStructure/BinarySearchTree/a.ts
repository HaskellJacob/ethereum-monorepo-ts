import { BinarySearchTree } from 'lib/DataStructure/BinarySearchTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import * as V from '@packages/core/validator'
import { apply } from '@packages/core/common'
import {Fn} from 'lib/Common/Fn'
import {randomInt} from '@packages/core/common/random'

let BinarySearchTree0 = BinarySearchTree<V.Int>();
console.log(BinarySearchTree0.prototype);
BinarySearchTree0 = NAryTree.composers.withInvertedReflection(BinarySearchTree0);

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
  let subtree = newTree.find(tree.value);
  if (subtree) {
    console.log(`${tree.toLabel()} is found in the clone.`);
  } else {
    console.log(`${tree.toLabel()} is not found in the clone.`);
  }
});
console.log('');

console.log('preorder walk');
let preorderTree: BinarySearchTree<V.Int> | null = tree.preorderMin();
newTree.preorderTraverse(tree => {
  console.log(tree.value);
  if (!preorderTree || !tree.shallowEqual(preorderTree)) {
    throw new Error('preorder fails');
  }
  preorderTree = preorderTree.preorderSuccessor();
});
console.log('reverse');
preorderTree = tree.preorderMax();
while (preorderTree) {
  console.log(preorderTree.value);
  preorderTree = preorderTree.preorderPredecessor();
}
console.log('');

console.log('postorder walk');
let postorderTree: BinarySearchTree<V.Int> | null = tree.postorderMin();
newTree.postorderTraverse(tree => {
  console.log(tree.value);
  if (!postorderTree || !tree.shallowEqual(postorderTree)) {
    throw new Error('postorder fails');
  }
  postorderTree = postorderTree.postorderSuccessor();
});
console.log('reverse');
postorderTree = tree.postorderMax();
while (postorderTree) {
  console.log(postorderTree.value);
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