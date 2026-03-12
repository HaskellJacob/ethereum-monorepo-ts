import { BinarySearchTree } from 'lib/DataStructure/BinarySearchTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import * as V from '@packages/core/validator'
import { apply } from '@packages/core/common'
import {Fn} from 'lib/Common/Fn'
import {randomInt} from '@packages/core/common/random'
import {Test} from '@packages/unit-test/Test'

new Test()('BinarySearchTree', _ => {
  let BinarySearchTree0 = BinarySearchTree<V.Int>();
  BinarySearchTree0 = NAryTree.composers.withInvertedReflection(BinarySearchTree0);
  let tree = new BinarySearchTree0(50);

  for (let i = 1; i < 30; i++) {
    let subtree: BinarySearchTree<V.Int> | null = tree.insert(randomInt(1, 1e3));
    let path: V.String[] = [];
    while (subtree) {
      path.push(subtree.toLabel());
      subtree = subtree.parent;
    }
    console.log(path);
  }

  tree.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });

  let values: V.Int[] = [];

  let pointer: BinarySearchTree<V.Int> | null = tree.min();
  while (pointer) {
    console.log(`label: ${pointer.toLabel()}`);
    values.push(pointer.value);
    pointer = pointer.successor();
  }
  console.log('');
  console.log(values);
  console.log('');
  pointer = tree.max();
  while (pointer) {
    console.log(`label: ${pointer.toLabel()}`);
    pointer = pointer.predecessor();
  }
  pointer = tree.min();

  _.test(`tree.inorderTraverse`, _ => {
    tree.inorderTraverse(tree => {
      if (pointer) {
        _.assert(pointer.value == tree.value, `pointer.value == tree.value`);
        pointer = pointer.successor();
      } else {
        _.guard(() => {throw new Error(`pointer is null.`)});
      }
      console.log(tree.toLabel());
    });
  });

  let i = 10, deleteCount = 10;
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

  _.test(`values = newValues UNION deleteValues`, _ => {
    let j = 0;
    tree.inorderTraverse(tree => {
      if (j < i) {
        _.assert(tree.value === values[j], `tree.value === values[j]`);
      } else {
        _.assert(tree.value === values[j + deleteCount], `tree.value === values[j + deleteCount]`);
      }
      console.log(tree.toLabel());
      j++;
    });
  });
});