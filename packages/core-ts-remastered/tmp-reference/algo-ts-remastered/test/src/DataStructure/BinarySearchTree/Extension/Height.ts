import {BinarySearchTreeExtension_Height} from 'lib/DataStructure/BinarySearchTree/Extension/Height'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import * as V from '@packages/core/validator'
import { apply } from '@packages/core/common'
import {Fn} from 'lib/Common/Fn'
import {randomInt} from '@packages/core/common/random'

let BinarySearchTreeExtension_Height0 = BinarySearchTreeExtension_Height<V.Int>();
console.log(BinarySearchTreeExtension_Height0.prototype);
BinarySearchTreeExtension_Height0 = NAryTree.composers.withInvertedReflection(BinarySearchTreeExtension_Height0);

let tree = new BinarySearchTreeExtension_Height0(50);

let values: V.Int[] = [];
for (let i = 1; i < 20; i++) {
  let value = randomInt(1, 1e2);
  let subtree: BinarySearchTreeExtension_Height<V.Int> | null = tree.insert(value);
  values.push(value);
}

let newTree = tree.clone();

tree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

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

newTree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

let i = 5, deleteCount = 5;
let deleteValues = values.slice(i, i + deleteCount);
deleteValues.forEach(value => {
  let subtree = tree.remove(value);
  if (subtree) {
    console.log(`${value} is removed.`);
    subtree.draw({}, (accString, shouldSkipLine) => {
      process.stdout.write(accString);
      if (shouldSkipLine) {
        process.stdout.write('\n');
      }
    });
  }
});

tree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});
console.log('');
newTree.draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});