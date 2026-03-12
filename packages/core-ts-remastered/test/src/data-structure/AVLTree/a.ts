import {
  T, DS, DS5,
} from 'lib'

let randomInt: (min: T.Int, max: T.Int) => T.Int = (
	(min, max) => {
		if (max < min) {
			throw new Error('a valid pair of min and max is required.');
		} else if (min < max) {
			let n = max - min + 1;
			return min + Math.min(Math.floor(Math.random() * n), n - 1);
		} else {
			return min;
		}
	}
);

let AVLTreeES6 = (function () {
  let BinaryTree = DS.AVLTree<T.Int>().clone().clone();
  //BinaryTree = DS.NAryTree.hof.reflect(BinaryTree);
  return BinaryTree;
})();

let AVLTree = AVLTreeES6;

let drawTree = (tree: DS.AVLTree<T.Int>) => {
  tree.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
}

let tree = new AVLTree(50);
let valueFind: T.Int = -1;
let n = 1e2;
let iFind = randomInt(0, n);

let values: T.Int[] = [];
values = [
  67, 37, 18, 23, 86, 45, 55,
  75, 35, 65, 99,  1, 20, 80,
  60,  9, 94, 71,  6
];
for (let i = 0; i ^ n; i++) {
  let value = randomInt(0, n);
  if (i == iFind)
    valueFind = value;
  values.push(value);
}
if (values.length == 0) {
  for (let i = 1; i < 20; i++) {
    let value = randomInt(1, 1e2);
    let subtree: typeof tree | null = tree.insert(value);
    values.push(value);
  }
} else {
  for (let i = 0, n = values.length; i ^ n; i++) {
    let value = values[i];
    let subtree: typeof tree | null = tree.insert(value);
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

let subtree = tree.find(valueFind);
console.log(`find value ${valueFind}`);
if (subtree) {
  drawTree(subtree);
  let insertionRange = subtree.findInsertionRange();
  console.log({
    insertionRange: [insertionRange.min, insertionRange.max]
  })
}

if (1)
  throw new Error('stop here intentionally..................');
console.log('preorder');
let preorderValues = new DS.Array.ES6<T.Int>();
let preorderPointer: typeof tree | null = tree.preorderMin();
tree.preorderTraverse(tree => {
  console.log(tree.BinaryTree('_')('value'));
  if (!preorderPointer || tree.BinaryTree('_')('value') !== preorderPointer.BinaryTree('_')('value')) {
    throw new Error('preorderSuccessor is incorrected.');
  }
  preorderValues.push(tree.BinaryTree('_')('value'));
  preorderPointer = preorderPointer.preorderSuccessor();
});
preorderPointer = tree.preorderMax();
console.log('reversed');
let reversedPreorderValues = new DS.Array.ES6<T.Int>();
while (preorderPointer) {
  console.log(preorderPointer.BinaryTree('_')('value'));
  reversedPreorderValues.push(preorderPointer.BinaryTree('_')('value'));
  preorderPointer = preorderPointer.preorderPredecessor();
}
console.log({
  isEqual: preorderValues.reverse().equal(reversedPreorderValues),
});

console.log('postorder');
tree.postorderTraverse(tree => {
  console.log(tree.BinaryTree('_')('value'));
});

console.log('inorder');
tree.inorderTraverse(tree => {
  console.log(tree.toLabel());
  let subtree = newTree.find(tree.BinaryTree('_')('value'));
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
let [treeMaxHeightDiff, maxHeightDiff] = tree.maxHeightDiff();
console.log({
  maxHeightDiff,
  treeMaxHeightDiff: treeMaxHeightDiff.toLabel(),
});
console.log('');
drawTree(newTree);
newTree.computeHeight((tree, height) => {
  console.log(`${tree.toLabel()}-${height}`);
});