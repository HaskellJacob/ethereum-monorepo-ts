import { BinaryTree } from 'lib/DataStructure/BinaryTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import * as V from '@packages/core/validator'
import { apply } from '@packages/core/common'
import {Fn} from 'lib/Common/Fn'

let BinaryTree0 = BinaryTree<V.String>();
BinaryTree0 = NAryTree.composers.withInvertedReflection(BinaryTree0);

let treeA = new BinaryTree0('A');
let treeB = new BinaryTree0('B');
let treeC = new BinaryTree0('C');
let treeD = new BinaryTree0('D');
let treeE = new BinaryTree0('E');
let treeF = new BinaryTree0('F');
let treeG = new BinaryTree0('G');
let treeH = new BinaryTree0('H');
let treeI = new BinaryTree0('I');

treeB.setLeft(treeA);
treeD.setLeft(treeC);
treeD.setRight(treeE);
treeB.setRight(treeD);
treeF.setLeft(treeB);
treeF.setRight(treeG);
treeI.setLeft(treeH);
treeG.setRight(treeI);

let newTree = treeF.clone();
treeH.transplant(newTree);

treeF.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

treeF.inorderTraverse(tree => {
  console.log(tree.toLabel());
});
console.log('');

newTree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});