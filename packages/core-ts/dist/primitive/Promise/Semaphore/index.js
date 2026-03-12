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
exports.Semaphore = exports.SemaphoreES6 = exports.$Semaphore = void 0;
__exportStar(require("lib/primitive/Promise/Semaphore/impl"), exports);
var impl_1 = require("lib/primitive/Promise/Semaphore/impl");
Object.defineProperty(exports, "$Semaphore", { enumerable: true, get: function () { return impl_1.Semaphore; } });
var SemaphoreES6 = /** @class */ (function () {
    function SemaphoreES6(concurrency) {
        return new ((0, impl_1.Semaphore)())(concurrency);
    }
    return SemaphoreES6;
}());
exports.SemaphoreES6 = SemaphoreES6;
exports.Semaphore = SemaphoreES6;
