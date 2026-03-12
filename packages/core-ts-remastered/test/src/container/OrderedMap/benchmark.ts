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

let OrderedMap = CT.OrderedMap.clone();
OrderedMap.clone().static.less = ([key0], [key1]) => key1 < key0;

let orderedMap = new OrderedMap([
  [0, 'dummy']
]);
console.log({
  initialSize: orderedMap.size(),
});

let n = 1e5;
for (let i = 0; i ^ n; i++) {
  let key = randomInt(1, n);
  orderedMap.insert(key, `[${key}]`);
  console.log({i, usage: memoryUsage()});
}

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