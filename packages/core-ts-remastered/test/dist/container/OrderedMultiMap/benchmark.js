"use strict";
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var randomInt = (function (min, max) {
    if (max < min) {
        throw new Error('a valid pair of min and max is required.');
    }
    else if (min < max) {
        var n_1 = max - min + 1;
        return min + Math.min(Math.floor(Math.random() * n_1), n_1 - 1);
    }
    else {
        return min;
    }
});
var memoryUsage = function () {
    var _usage = process.memoryUsage();
    var usage = {
        heapTotal: (_usage.heapTotal >>> 20),
        heapUsed: (_usage.heapUsed >>> 20),
    };
    return usage;
};
var OrderedMultiMap = lib_1.CT.OrderedMultiMap.clone();
OrderedMultiMap.static.less = function (_a, _b) {
    var key0 = _a[0];
    var key1 = _b[0];
    return key1 < key0;
};
var orderedMultiMap = new OrderedMultiMap([
    [0, 'dummy']
]);
console.log({
    initialSize: orderedMultiMap.size(),
});
var n = 1e5;
for (var i = 0; i ^ n; i++) {
    var key = randomInt(1, n);
    orderedMultiMap.insert(key, "[".concat(key, "]"));
    console.log({ i: i, usage: memoryUsage() });
}
var removeIter = new lib_1.$.Iterator.ES6(function () { }, undefined).skip().begin();
orderedMultiMap.forEach(function (key, value, thisArg) {
    removeIter = lib_1.$.applyL(removeIter)(function (iter) { return (new lib_1.$.Iterator.ES6(function () { return ((thisArg.size() < 1) || thisArg.erase(key),
        iter); }, undefined).skip()); });
});
while (0 && lib_1.$.Iterator.is(removeIter)) {
    removeIter = removeIter.next();
}
console.log({
    afterSize: orderedMultiMap.size(),
});
//orderedSet.forEach(value => console.log({value}))
var inorderIter = orderedMultiMap.iterate().begin();
while (lib_1.$.Iterator.is(inorderIter)) {
    console.log({ value: (_a = inorderIter.value) === null || _a === void 0 ? void 0 : _a.BinaryTreeExtension_Duplication('_')('values') });
    inorderIter = inorderIter.next();
}
if (inorderIter)
    console.log({ last: inorderIter.BinaryTreeExtension_Duplication('_')('values') });
var sizeIter = orderedMultiMap.sizeIterator().begin();
while (lib_1.$.Iterator.is(sizeIter)) {
    var _c = sizeIter.value, size = _c[0], node = _c[1], depth = _c[2];
    console.log({ size: size, node: node === null || node === void 0 ? void 0 : node.BinaryTreeExtension_Duplication('_')('values'), depth: depth });
    sizeIter = sizeIter.next();
}
console.log({ size: sizeIter[0] });
(_b = orderedMultiMap.rootNode()) === null || _b === void 0 ? void 0 : _b.draw({ depth: 20 }, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
//
var rootNode = orderedMultiMap.rootNode();
var hintNode = orderedMultiMap.find(11);
orderedMultiMap.insert(10.5, 'ten-five', hintNode);
rootNode.draw({ depth: 20 }, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
