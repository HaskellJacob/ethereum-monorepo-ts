import {AVLTreeExtension_Duplicate} from 'lib/DataStructure/AVLTree/Extension/Duplicate'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {NAryTree} from 'lib/DataStructure/NAryTree'

let AVLTree0 = AVLTreeExtension_Duplicate<number>(StrictWeakOrdering.less);
AVLTree0 = NAryTree.composers.withInvertedReflection(AVLTree0);
let tree0 = new AVLTree0([1,1,1,]);

let keys: number[] = [33, 22, 44, 11, 1];
for (let i = 1; i < 2e2; i++) {
  keys.push(i);
}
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

console.log('inorder walk');
tree0.inorderTraverse(tree => {
  console.log(tree.value);
})
drawTree(tree0);