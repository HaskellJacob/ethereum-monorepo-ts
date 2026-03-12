import {BinarySearchTreeExtension_Height_Rotation_Duplicate} from 'lib/DataStructure/BinarySearchTree/Extension/Height_Rotation_Duplicate'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {NAryTree} from 'lib/DataStructure/NAryTree'

let AVLTree0 = BinarySearchTreeExtension_Height_Rotation_Duplicate<number>(StrictWeakOrdering.less);
AVLTree0 = NAryTree.composers.withInvertedReflection(AVLTree0);
let tree0 = new AVLTree0([1]);

let keys = [33, 22, 44, 11, 1];
keys.forEach(key => {
  tree0.insert([key])
});
keys.forEach(key => {
  tree0.insert([key])
});

let drawTree = (tree: NAryTree) => {
  tree.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
}

drawTree(tree0);