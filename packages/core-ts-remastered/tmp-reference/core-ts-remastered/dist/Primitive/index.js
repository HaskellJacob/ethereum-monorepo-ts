"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferencePromiseSymbols = exports.ReferencePromise = exports.Promise = void 0;
__exportStar(require("lib/Primitive/Object"), exports);
__exportStar(require("lib/Primitive/Task"), exports);
__exportStar(require("lib/Primitive/Tuple"), exports);
var ReferencePromise_1 = require("lib/Primitive/ReferencePromise");
Object.defineProperty(exports, "Promise", { enumerable: true, get: function () { return ReferencePromise_1.Promise; } });
Object.defineProperty(exports, "ReferencePromise", { enumerable: true, get: function () { return ReferencePromise_1.ReferencePromise; } });
Object.defineProperty(exports, "ReferencePromiseSymbols", { enumerable: true, get: function () { return ReferencePromise_1.ReferencePromiseSymbols; } });
