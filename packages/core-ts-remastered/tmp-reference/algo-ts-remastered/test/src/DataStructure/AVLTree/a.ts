import {AVLTree} from 'lib/DataStructure/AVLTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import * as V from '@packages/core/validator'
import { apply } from '@packages/core/common'
import {Fn} from 'lib/Common/Fn'
import {randomInt} from '@packages/core/common/random'
import {Vector} from 'lib/DataStructure/Vector'

let drawTree = (tree: NAryTree) => {
  tree.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
}

let AVLTree0 = AVLTree<V.Int>();
console.log(AVLTree0.prototype);
AVLTree0 = NAryTree.composers.withInvertedReflection(AVLTree0);

let tree = new AVLTree0(50);

let values: V.Int[] = [];
values = [
  67, 37, 18, 23, 86, 45, 55,
  75, 35, 65, 99,  1, 20, 80,
  60,  9, 94, 71,  6
];
if (values.length == 0) {
  for (let i = 1; i < 20; i++) {
    let value = randomInt(1, 1e2);
    let subtree: AVLTree<V.Int> | null = tree.insert(value);
    values.push(value);
  }
} else {
  for (let i = 0, n = values.length; i ^ n; i++) {
    let value = values[i];
    let subtree: AVLTree<V.Int> | null = tree.insert(value);
  }
}
console.log(values);

let newTree = tree.clone();
let rotateSubtree = tree.find(67);
if (rotateSubtree) {
  let newRoot = rotateSubtree.rotateRight();
  console.log('newRoot=');
  drawTree(newRoot);
} else {
  throw new Error('a');
}

console.log('tree=');
drawTree(tree);

console.log('preorder');
let preorderValues = new (Vector<V.Int>());
let preorderPointer: AVLTree<V.Int> | null = tree.preorderMin();
tree.preorderTraverse(tree => {
  console.log(tree.value);
  if (!preorderPointer || tree.value !== preorderPointer.value) {
    throw new Error('preorderSuccessor is incorrected.');
  }
  preorderValues.push(tree.value);
  preorderPointer = preorderPointer.preorderSuccessor();
});
preorderPointer = tree.preorderMax();
console.log('reversed');
let reversedPreorderValues = new (Vector<V.Int>());
while (preorderPointer) {
  console.log(preorderPointer.value);
  reversedPreorderValues.push(preorderPointer.value);
  preorderPointer = preorderPointer.preorderPredecessor();
}
console.log({
  isEqual: preorderValues.reverse().equal(reversedPreorderValues),
});

console.log('postorder');
tree.postorderTraverse(tree => {
  console.log(tree.value);
});

console.log('inorder');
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

console.log('newTree=');
drawTree(newTree);

let i = 5, deleteCount = 5;
let deleteValues = values.slice(i, i + deleteCount);
deleteValues.forEach(value => {
  let subtree = tree.remove(value);
  if (subtree) {
    console.log(`${value} is removed.`);
    drawTree(subtree);
  }
});

drawTree(tree);
tree.computeHeight((tree, height) => {
  console.log(`${tree.toLabel()}-${height}`);
});
console.log('');
drawTree(newTree);
newTree.computeHeight((tree, height) => {
  console.log(`${tree.toLabel()}-${height}`);
});