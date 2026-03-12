import {
  T, $, CT
} from 'lib'

let orderedSet = new CT.OrderedSet([10, 2, 1, 12, 4, 7, 6, 3, 11, 8, 5, 9, 2, 10]);
console.log({
  initialSize: orderedSet.size(),
})

let removeIter = new $.Iterator.ES6<void>(() => {}, undefined).skip().begin();
orderedSet.forEach((value, thisArg) => {
  removeIter = $.applyL(removeIter)(iter => (
    new $.Iterator.ES6(() => (
      (thisArg.size() < 1) || thisArg.erase(value),
      iter
    ), undefined).skip()
  ));
});
while (0 && $.Iterator.is(removeIter)) {
  removeIter = removeIter.next();
}
console.log({
  afterSize: orderedSet.size(),
})

//orderedSet.forEach(value => console.log({value}))
let inorderIter = orderedSet.iterate().begin();
while ($.Iterator.is(inorderIter)) {
  console.log({value: inorderIter.value?.BinaryTree('_')('value')});
  inorderIter = inorderIter.next();
}
if (inorderIter)
  console.log({last: inorderIter.BinaryTree('_')('value')})

let sizeIter = orderedSet.sizeIterator().begin();
while ($.Iterator.is(sizeIter)) {
  let [size, node, depth] = sizeIter.value;
  console.log({size, node: node?.BinaryTree('_')('value'), depth});
  sizeIter = sizeIter.next();
}
console.log({size: sizeIter[0]})
orderedSet.rootNode()?.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

//
let rootNode = orderedSet.rootNode()!;
let hintNode = rootNode.find(11);
orderedSet.insert(10.5, hintNode);
rootNode.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});