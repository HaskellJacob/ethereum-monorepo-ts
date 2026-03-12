"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CircularQueue = exports.CircularQueueES6 = void 0;
__exportStar(require("lib/data-structure/CircularQueue/impl"), exports);
var impl_1 = require("lib/data-structure/CircularQueue/impl");
var CircularQueueES6 = /** @class */ (function () {
    function CircularQueueES6(capacity) {
        return new ((0, impl_1.CircularQueue)())(capacity);
    }
    return CircularQueueES6;
}());
exports.CircularQueueES6 = CircularQueueES6;
exports.CircularQueue = CircularQueueES6;
