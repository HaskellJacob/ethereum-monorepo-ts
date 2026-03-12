"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var OrderedMap_1 = require("lib/Container/OrderedMap");
var orderedMap = new ((0, OrderedMap_1.OrderedMap)());
var keys = [33, 22, 44, 11, 1];
keys.forEach(function (key, i) {
    orderedMap.put(key, "".concat(key, "-").concat(i));
});
console.log({ size: orderedMap.size() });
keys.forEach(function (key, i) {
    orderedMap.put(key, "".concat(key, "-").concat(i));
});
console.log({ size: orderedMap.size() });
keys.forEach(function (key, i) {
    var deletedValue = orderedMap.delete(key);
    if (deletedValue) {
        console.log({ key: key, deletedValue: deletedValue });
    }
});
/*keys.forEach((key, i) => {
  let deletedValue = orderedMap.delete(key);
  if (deletedValue) {
    console.log({key, deletedValue});
  }
});*/
console.log({ size: orderedMap.size() });
console.log('forEach');
orderedMap.forEach(function (key, value) {
    console.log({ key: key, value: value });
});
console.log();
keys.forEach(function (key, i) {
    orderedMap.put(key, "".concat(key, "-").concat(i));
});
console.log('forEach');
orderedMap.forEach(function (key, value) {
    console.log({ key: key, value: value });
});
console.log();
