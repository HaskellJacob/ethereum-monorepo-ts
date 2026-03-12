import {
  T, $, CT
} from 'lib'

let OrderedMultiSet = new CT.OrderedMultiSet([10, 2, 1, 12, 4, 7, 6, 3, 11, 8, 5, 9, 2, 10]);
console.log({
  initialSize: OrderedMultiSet.size(),
})
OrderedMultiSet.rootNode()?.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

let removeIter = new $.Iterator.ES6<void>(() => {}, undefined).skip().begin();
OrderedMultiSet.forEach((value, thisArg) => {
  removeIter = $.applyL(removeIter)(iter => (
    new $.Iterator.ES6(() => (
      (thisArg.size() < 4) || thisArg.erase(value),
      iter
    ), undefined).skip()
  ));
});
while (0 && $.Iterator.is(removeIter)) {
  removeIter = removeIter.next();
}
console.log({
  afterSize: OrderedMultiSet.size(),
})

//OrderedMultiSet.forEach(value => console.log({value}))
let inorderIter = OrderedMultiSet.iterate().begin();
while ($.Iterator.is(inorderIter)) {
  console.log(inorderIter.value?.toLabel());
  inorderIter = inorderIter.next();
}
if (inorderIter)
  console.log({last: inorderIter.BinaryTree('_')('value')})

let sizeIter = OrderedMultiSet.sizeIterator().begin();
while ($.Iterator.is(sizeIter)) {
  let [size, node, depth] = sizeIter.value;
  console.log({size, node: node?.BinaryTree('_')('value'), depth});
  sizeIter = sizeIter.next();
}
console.log({size: sizeIter[0]})
OrderedMultiSet.rootNode()?.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});