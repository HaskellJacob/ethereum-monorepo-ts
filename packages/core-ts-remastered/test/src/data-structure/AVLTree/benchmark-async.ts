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
  AVLTree = DS.NAryTree.hof.reflect<T.Number>()(AVLTree);
  return AVLTree;
})();

let AVLTree = AVLTreeES6;

let drawTree = <AVLTree extends DS.NAryTree.Kind>(tree: DS.NAryTree.Template<AVLTree, T.Int>) => {
  /*tree.drawThunk({depth: 20}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  }).end(
    () => {},
    console.error,
    (next, reject) => {
      next()
    },
    (resolve, value, reject) => {
      resolve();
    }
  )*/
  return 0 ||
  new Promise<void>((resolve, reject) => {
    tree.drawThunk({depth: 20}, (accString, shouldSkipLine) => {
      process.stdout.write(accString);
      if (shouldSkipLine) {
        process.stdout.write('\n');
      }
    }).end({
      resolve,
      reject,
      onNext: (next, reject) => {
        new Promise(r => setTimeout(r, 1))
          .then(next, reject);
      },
      onResolve: (resolve, reject, value) => {
        resolve();
      }
    })
  });
}

let tree = new AVLTree(50);
let i = 0;

let nInsert = 0;
for (let i = 0, n = 1e3; i ^ n; i++) {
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