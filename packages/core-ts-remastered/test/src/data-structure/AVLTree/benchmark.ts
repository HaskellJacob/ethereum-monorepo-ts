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

let memoryUsage = () => {
  let _usage = process.memoryUsage();
  let usage = {
    heapTotal: (_usage.heapTotal >>> 20),
    heapUsed: (_usage.heapUsed >>> 20),
  };
  return usage;
};

let AVLTreeES6 = (function () {
  let AVLTree = DS.AVLTree<T.Int>().clone().clone();
  AVLTree = DS.NAryTree.hof.reflect()(AVLTree);
  AVLTree = AVLTree.clone().clone();
  return AVLTree;
})();

let AVLTree = AVLTreeES6;

let drawTree = <AVLTree extends DS.NAryTree.Kind>(tree: DS.NAryTree.Template<AVLTree, T.Int>) => {
  tree.draw({depth: 20}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
}

let tree = new AVLTree(50);
let i = 0;

let nInsert = 0;
for (let i = 0, n = 1e4; i ^ n; i++) {
  let value = randomInt(0, n);
  console.log(`insert ${value}------`);
  console.log({
    i,
    usage: memoryUsage(),
  });
  let subtree: typeof tree | null = tree.insert(value);
  if (subtree.isNewlyInserted())
    nInsert++;
}
console.log({nInsert});

let treeParent: typeof tree | null;
while (treeParent = tree.BinaryTree('_')('parent')) {
  tree = treeParent;
}
console.log({tree________________________: tree.toLabel()})
let newTree = tree.clone();

console.log({
  validateBST_naive: tree.validateBST('naive'),
  validateBST_efficient_lowerUpperLimits: tree.validateBST('efficient_lowerUpperLimits'),
  validateBST_efficient_inorderTraverse: tree.validateBST('efficient_inorderTraverse'),
})

console.log('tree=');
drawTree(tree);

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
tree.preorderTraverse(tree => {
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
tree.postorderTraverse(tree => {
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

tree.computeHeight((tree, height) => {
  console.log(`${tree.toLabel()}-${height}`);
  if (tree.BinaryTreeExtension_Height('_')('height') != height) {
    throw new Error('tree height is not ccrrectly maintained.');
  }
});

let treeSize: T.Int;
let [treeMaxHeightDiff, maxHeightDiff] = tree.maxHeightDiff();
console.log({
  maxHeightDiff,
  treeMaxHeightDiff: treeMaxHeightDiff.toLabel(),
});

treeSize = tree.size();
console.log({treeSize});

postorder.reverse().forEach(value => {
  if (tree.size() == 1) return;
  console.log(`remove ${value}`);

  let subtree = tree.remove(value);
  if (subtree) {
    //console.log({subTreeSize: subtree.size()});
    //drawTree(subtree);
  }
  treeSize = tree.size();
  console.log({treeSize});
});

console.log('tree=');
drawTree(tree);