import {
  T, $, CT
} from 'lib'

let OrderedMap = CT.OrderedMap.clone();
OrderedMap.static.less = ([key0], [key1]) => key1 < key0;

let orderedMap = new OrderedMap([
  [10, 'ten'], [2, 'two'], [1, 'one'], [12, 'twelve'], [4, 'four'], 
  [7, 'seven'], [6, 'six'], [3, 'three'], [11, 'eleven'], [8, 'eight'], 
  [5, 'five'], [9, 'nine'], [2, 'two'], [10, 'ten']
]);
console.log({
  initialSize: orderedMap.size(),
})

let removeIter = new $.Iterator.ES6<void>(() => {}, undefined).skip().begin();
orderedMap.forEach((key, value, thisArg) => {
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
  afterSize: orderedMap.size(),
})

//orderedSet.forEach(value => console.log({value}))
let inorderIter = orderedMap.iterate().begin();
while ($.Iterator.is(inorderIter)) {
  console.log({value: inorderIter.value?.BinaryTree('_')('value')});
  inorderIter = inorderIter.next();
}
if (inorderIter)
  console.log({last: inorderIter.BinaryTree('_')('value')})

let sizeIter = orderedMap.sizeIterator().begin();
while ($.Iterator.is(sizeIter)) {
  let [size, node, depth] = sizeIter.value;
  console.log({size, node: node?.BinaryTree('_')('value'), depth});
  sizeIter = sizeIter.next();
}
console.log({size: sizeIter[0]})
orderedMap.rootNode()?.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

//
let rootNode = orderedMap.rootNode()!;
let hintNode = orderedMap.find(11);
orderedMap.insert(10.5, 'ten-five', hintNode);
rootNode.draw({depth: 20}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});