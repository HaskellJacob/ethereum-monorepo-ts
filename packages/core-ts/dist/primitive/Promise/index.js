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
exports.Promise = exports.$PromiseES6 = void 0;
__exportStar(require("lib/primitive/Promise/impl"), exports);
var impl_1 = require("lib/primitive/Promise/impl");
var $PromiseES6 = /** @class */ (function () {
    function $PromiseES6(executor) {
        return new ((0, impl_1.$Promise)())(executor);
    }
    $PromiseES6.is = (impl_1.$Promise.is);
    $PromiseES6.resolve = (impl_1.$Promise.resolve);
    $PromiseES6.reject = (impl_1.$Promise.reject);
    $PromiseES6.await = (impl_1.$Promise.await);
    $PromiseES6.all = (impl_1.$Promise.all);
    $PromiseES6.race = (impl_1.$Promise.race);
    $PromiseES6.any = (impl_1.$Promise.any);
    return $PromiseES6;
}());
exports.$PromiseES6 = $PromiseES6;
exports.Promise = $PromiseES6;
