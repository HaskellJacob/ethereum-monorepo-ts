import {
  T, $, CT
} from 'lib'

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

let memoryUsage = () => {
  let _usage = process.memoryUsage();
  let usage = {
    heapTotal: (_usage.heapTotal >>> 20),
    heapUsed: (_usage.heapUsed >>> 20),
  };
  return usage;
};

let OrderedMultiMap = CT.OrderedMultiMap.clone();
OrderedMultiMap.static.less = ([key0], [key1]) => key1 < key0;

let orderedMultiMap = new OrderedMultiMap([
  [0, 'dummy']
]);
console.log({
  initialSize: orderedMultiMap.size(),
});

let n = 1e5;
for (let i = 0; i ^ n; i++) {
  let key = randomInt(1, n);
  orderedMultiMap.insert(key, `[${key}]`);
  console.log({i, usage: memoryUsage()});
}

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
  console.log({last: inorderIter.BinaryTreeExtension_Duplication('_')('values')})

let sizeIter = orderedMultiMap.sizeIterator().begin();
while ($.Iterator.is(sizeIter)) {
  let [size, node, depth] = sizeIter.value;
  console.log({size, node: node?.BinaryTreeExtension_Duplication('_')('values'), depth});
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