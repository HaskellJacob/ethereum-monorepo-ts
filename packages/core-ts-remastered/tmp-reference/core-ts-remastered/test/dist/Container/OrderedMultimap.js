"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
var CT = __importStar(require("lib/Container"));
var orderedMap = new CT.OrderedMultimapES6();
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
keys.forEach(function (key, i) {
    orderedMap.put(key, "".concat(key, "-").concat(i));
});
keys.forEach(function (key, i) {
    orderedMap.put(key, "".concat(key, "-").concat(i));
});
console.log({ size: orderedMap.size() });
console.log('forEach');
orderedMap.forEach(function (key, value) {
    console.log({ key: key, value: value });
});
console.log();
