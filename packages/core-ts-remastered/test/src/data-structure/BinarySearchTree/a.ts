import {
  T, DS, DS5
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

let BinaryTreeES6 = (function () {
  let BinaryTree = DS.BinarySearchTree<T.Number>().clone().clone();
  //BinaryTree = DS.NAryTree.hof.reflect(BinaryTree);
  BinaryTree.prototype.new = value => new BinaryTreeES6(value);
  return BinaryTree;
})();

let BinarySearchTree0 = BinaryTreeES6;

let tree = new BinarySearchTree0(50);
let i = 0;

let values = [
  25,
  75, 70, 80, 100, 90, 85, 105, 88, 101,
  35, 40, 10, 15, 13
];
values = [];
for (let i = 0; i ^ 1e2; i++) {
  values.push(randomInt(0, 1e4));
}
values.forEach(value => {
  tree.insert(value);
});

let newTree = tree.clone();
//tree.transplant(newTree);

console.log({
  validateBST: newTree.validateBST('efficient_lowerUpperLimits')
})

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
  let subtree = newTree.find(tree.BinaryTree('_')('value'));
  if (subtree) {
    console.log(`${tree.toLabel()} is found in the clone.`);
  } else {
    console.log(`${tree.toLabel()} is not found in the clone.`);
  }
});
console.log('');

console.log('preorder walk');
let preorderTree: typeof tree | null = tree.preorderMin();
newTree.preorderTraverse(tree => {
  console.log(tree.BinaryTree('_')('value'));
  if (!preorderTree || !tree.shallowEqual(preorderTree)) {
    throw new Error('preorder fails');
  }
  preorderTree = preorderTree.preorderSuccessor();
});
console.log('reverse preorder walk');
preorderTree = tree.preorderMax();
while (preorderTree) {
  console.log(preorderTree.BinaryTree('_')('value'));
  preorderTree = preorderTree.preorderPredecessor();
}
console.log('');

console.log('postorder walk');
let postorder: T.Int[] = [];
let postorderTree: typeof tree | null = tree.postorderMin();
newTree.postorderTraverse(tree => {
  let value = tree.BinaryTree('_')('value');
  console.log(value);
  if (!postorderTree || !tree.shallowEqual(postorderTree)) {
    throw new Error('postorder fails');
  }
  postorderTree = postorderTree.postorderSuccessor();
  postorder.push(value);
});
console.log('reverse postorder walk');
i = postorder.length - 1;
postorderTree = tree.postorderMax();
while (postorderTree) {
  console.log(postorderTree.BinaryTree('_')('value'));
  if (postorderTree.BinaryTree('_')('value') != postorder[i--]) 
    throw new Error('reverse postorder fails');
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