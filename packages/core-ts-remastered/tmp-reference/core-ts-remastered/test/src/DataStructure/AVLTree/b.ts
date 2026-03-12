import * as D from 'lib/DataStructure'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Test} from '@packages/unit-test/Test'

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

let drawTree = (tree: D.NAryTree) => {
  tree.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
}
let log = (...args: any[]) => {
  console.log(...args);
};

let promise = Promise.resolve();
drawTree = (tree: D.NAryTree) => {
  tree.draw({}, (accString, shouldSkipLine) => {
    promise = promise.then(() => {
      process.stdout.write(accString);
      if (shouldSkipLine) {
        process.stdout.write('\n');
      }
    });
    promise = promise.then(() => new Promise(r => setTimeout(r, 1)));
  });
}
log = (...args) => {
  promise = promise.then(() => {
    console.log(...args);
  })
};
promise = promise.catch(console.error);

new Test()('AVLTree', _ => {
  let AVLTree0 = D.AVLTree<T.Int>();
  AVLTree0 = D.NAryTree.reflect(AVLTree0);

  let tree = new AVLTree0(50);

  let subtree: D.AVLTree<T.Int> | null = null;
  let values: T.Int[] = [];
  if (values.length == 0) {
    for (let i = 1; i < 3e1; i++) {
      let value = i;
      subtree = tree.insert(value);
      values.push(value);
    }
  } else {
    for (let i = 0, n = values.length; i ^ n; i++) {
      let value = values[i];
      subtree = tree.insert(value);
    }
  }
  
  log(values);
  tree.breadthFirstSearch(tree => {
    log(`breadth-first: ${tree.toLabel()}`);
    return false;
  });
  tree.depthFirstSearch(tree => {
    log(`depth-first: ${tree.toLabel()}`);
    return false;
  });
  tree.inorderTraverse_(tree => {
    log(`inorderTraverse_: ${tree.toLabel()}`);
    if (tree.BinaryTree('value') > 18) return true;
    return false;
  });

  let newTree = tree.clone();
  //let newTree0 = newTree.clone();
  let isValid = true;
  if (subtree) {
    /*subtree.transplant(newTree);
    newTree.max().transplant(newTree0);
    newTree0.balance();*/
  }

  let isPreorderEqual = true;
  (function () {
    //tree.rotateLeft();
    tree.rotateRight();
    isPreorderEqual = false;
  });

  _.test(`tree.equal(newTree) == ${isPreorderEqual}`, _ => {
    _.assert(tree.equal(newTree) == isPreorderEqual, `tree.equal(newTree) == ${isPreorderEqual}`);
  });
  _.test(`tree.inorderEqual(newTree)`, _ => {
    _.assert(tree.inorderEqual(newTree), `tree.inorderEqual(newTree)`);
  });
  _.test(`tree.preorderEqual(newTree) == ${isPreorderEqual}`, _ => {
    _.assert(tree.preorderEqual(newTree) == isPreorderEqual, `tree.preorderEqual(newTree) == ${isPreorderEqual}`);
  });
  _.test(`tree.postorderEqual(newTree) == ${isPreorderEqual}`, _ => {
    _.assert(tree.postorderEqual(newTree) == isPreorderEqual, `tree.postorderEqual(newTree) == ${isPreorderEqual}`);
  });

  _.test(`tree.validateBST()`, _ => {
    let isValidBST_naive = tree.validateBST('naive');
    let isValidBST_efficient_lowerUpperLimits = tree.validateBST('efficient_lowerUpperLimits');
    let isValidBST_efficient_inorderTraverse = tree.validateBST('efficient_inorderTraverse');
    log({
      isValidBST_naive,
      isValidBST_efficient_lowerUpperLimits,
      isValidBST_efficient_inorderTraverse,
    });
    _.assert(
      isValidBST_naive == isValid && isValidBST_efficient_lowerUpperLimits == isValid && isValidBST_efficient_inorderTraverse == isValid, 
      `isValidBST_naive == isValid && isValidBST_efficient_lowerUpperLimits == isValid && isValidBST_efficient_inorderTraverse == isValid`
    );
  });
  
  _.test(`tree.validateHeight()`, _ => {
    let isValidHeight = tree.validateHeight();
    log({isValidHeight});
    _.assert(
      isValidHeight, 
      `isValidHeight`
    );
  });

  _.test(`tree.isBalanced()`, _ => {
    let isBalanced = tree.isBalanced();
    log({isBalanced});
    //_.assert(isBalanced, `isBalanced`);
  });

  log('tree=');
  drawTree(tree);

  tree.inorderTraverse(tree => {
    log(tree.toLabel());
    let subtree = newTree.find(tree.BinaryTree('value'));
    if (subtree) {
      log(`${tree.toLabel()} is found in the clone.`);
    } else {
      log(`${tree.toLabel()} is not found in the clone.`);
    }
  });
  log('');

  log('newTree=');
  drawTree(newTree);

  let i = 5, deleteCount = 5;
  let deleteValues = values.slice(i, i + deleteCount);
  deleteValues.forEach(value => {
    let subtree = tree.remove(value);
    if (subtree) {
      log(`${value} is removed.`);
      drawTree(subtree);
    }
  });

  log('tree=');
  drawTree(tree);
  tree.computeHeight((tree, height) => {
    log(`${tree.toLabel()}-${height}`);
  });
  log('');
  log('newTree=');
  drawTree(newTree);
  newTree.computeHeight((tree, height) => {
    log(`${tree.toLabel()}-${height}`);
  });

  let valueToFind = 9;
  if (tree.find(valueToFind)) {
    log(`value ${valueToFind} is found.`);
  } else {
    log(`value ${valueToFind} is not found.`);
  }
});