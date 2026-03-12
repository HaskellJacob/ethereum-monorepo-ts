"use strict";
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var orderedSet = new lib_1.CT.OrderedSet([10, 2, 1, 12, 4, 7, 6, 3, 11, 8, 5, 9, 2, 10]);
console.log({
    initialSize: orderedSet.size(),
});
var removeIter = new lib_1.$.Iterator.ES6(function () { }, undefined).skip().begin();
orderedSet.forEach(function (value, thisArg) {
    removeIter = lib_1.$.applyL(removeIter)(function (iter) { return (new lib_1.$.Iterator.ES6(function () { return ((thisArg.size() < 1) || thisArg.erase(value),
        iter); }, undefined).skip()); });
});
while (0 && lib_1.$.Iterator.is(removeIter)) {
    removeIter = removeIter.next();
}
console.log({
    afterSize: orderedSet.size(),
});
//orderedSet.forEach(value => console.log({value}))
var inorderIter = orderedSet.iterate().begin();
while (lib_1.$.Iterator.is(inorderIter)) {
    console.log({ value: (_a = inorderIter.value) === null || _a === void 0 ? void 0 : _a.BinaryTree('_')('value') });
    inorderIter = inorderIter.next();
}
if (inorderIter)
    console.log({ last: inorderIter.BinaryTree('_')('value') });
var sizeIter = orderedSet.sizeIterator().begin();
while (lib_1.$.Iterator.is(sizeIter)) {
    var _c = sizeIter.value, size = _c[0], node = _c[1], depth = _c[2];
    console.log({ size: size, node: node === null || node === void 0 ? void 0 : node.BinaryTree('_')('value'), depth: depth });
    sizeIter = sizeIter.next();
}
console.log({ size: sizeIter[0] });
(_b = orderedSet.rootNode()) === null || _b === void 0 ? void 0 : _b.draw({ depth: 20 }, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
//
var rootNode = orderedSet.rootNode();
var hintNode = rootNode.find(11);
orderedSet.insert(10.5, hintNode);
rootNode.draw({ depth: 20 }, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
