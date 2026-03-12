"use strict";
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var OrderedMultiSet = new lib_1.CT.OrderedMultiSet([10, 2, 1, 12, 4, 7, 6, 3, 11, 8, 5, 9, 2, 10]);
console.log({
    initialSize: OrderedMultiSet.size(),
});
(_a = OrderedMultiSet.rootNode()) === null || _a === void 0 ? void 0 : _a.draw({ depth: 20 }, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
var removeIter = new lib_1.$.Iterator.ES6(function () { }, undefined).skip().begin();
OrderedMultiSet.forEach(function (value, thisArg) {
    removeIter = lib_1.$.applyL(removeIter)(function (iter) { return (new lib_1.$.Iterator.ES6(function () { return ((thisArg.size() < 4) || thisArg.erase(value),
        iter); }, undefined).skip()); });
});
while (0 && lib_1.$.Iterator.is(removeIter)) {
    removeIter = removeIter.next();
}
console.log({
    afterSize: OrderedMultiSet.size(),
});
//OrderedMultiSet.forEach(value => console.log({value}))
var inorderIter = OrderedMultiSet.iterate().begin();
while (lib_1.$.Iterator.is(inorderIter)) {
    console.log((_b = inorderIter.value) === null || _b === void 0 ? void 0 : _b.toLabel());
    inorderIter = inorderIter.next();
}
if (inorderIter)
    console.log({ last: inorderIter.BinaryTree('_')('value') });
var sizeIter = OrderedMultiSet.sizeIterator().begin();
while (lib_1.$.Iterator.is(sizeIter)) {
    var _d = sizeIter.value, size = _d[0], node = _d[1], depth = _d[2];
    console.log({ size: size, node: node === null || node === void 0 ? void 0 : node.BinaryTree('_')('value'), depth: depth });
    sizeIter = sizeIter.next();
}
console.log({ size: sizeIter[0] });
(_c = OrderedMultiSet.rootNode()) === null || _c === void 0 ? void 0 : _c.draw({ depth: 20 }, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
