import {
  T, $, CT
} from 'lib'

let OrderedMultiMap = CT.OrderedMultiMap.clone();
OrderedMultiMap.static.less = ([key0], [key1]) => key1 < key0;

let orderedMultiMap = new OrderedMultiMap([
  [10, 'ten'], [2, 'two'], [1, 'one'], [12, 'twelve'], [4, 'four'], 
  [7, 'seven'], [6, 'six'], [3, 'three'], [11, 'eleven'], [8, 'eight'], 
  [5, 'five'], [9, 'nine'], [2, 'two'], [10, 'ten']
]);
console.log({
  initialSize: orderedMultiMap.size(),
})

let removeIter = new $.Iterator.ES6<void>(() => {}, undefined).skip().begin();
orderedMultiMap.forEach((key, value, thisArg) => {
  removeIter = $.applyL(removeIter)(iter => (
    new $.Iterator.ES6(() => (
      (thisArg.size() < 1) || thisArg.erase(key),
      iter
    ), undefined).skip()
  ));
});
while (0 && $.Iterator.is(removeIter)) {
  removeIter = removeIter.next();
}
console.log({
  afterSize: orderedMultiMap.size(),
})

//orderedSet.forEach(value => console.log({value}))
let inorderIter = orderedMultiMap.iterate().begin();
while ($.Iterator.is(inorderIter)) {
  console.log({value: inorderIter.value?.BinaryTreeExtension_Duplication('_')('values')});
  inorderIter = inorderIter.next();
}
if (inorderIter)
  console.log({last: inorderIter.BinaryTree('_')('value')})

let sizeIter = orderedMultiMap.sizeIterator().begin();
while ($.Iterator.is(sizeIter)) {
  let [size, node, depth] = sizeIter.value;
  console.log({size, node: node?.BinaryTree('_')('value'), depth});
  sizeIter = sizeIter.next();
}
console.log({size: sizeIter[0]})
orderedMultiMap.rootNode()?.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

//
let rootNode = orderedMultiMap.rootNode()!;
let hintNode = orderedMultiMap.find(11);
orderedMultiMap.insert(10.5, 'ten-five', hintNode);
rootNode.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});