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
exports.ReferencePromiseSymbols = exports.ReferencePromise = exports.Promise = void 0;
var ReferencePromise_1 = require("lib/Primitive/ReferencePromise/ReferencePromise");
Object.defineProperty(exports, "ReferencePromiseSymbols", { enumerable: true, get: function () { return ReferencePromise_1.ReferencePromiseSymbols; } });
var Promise = /** @class */ (function () {
    function Promise(executor) {
        return new ((0, ReferencePromise_1.ReferencePromise)())(executor);
    }
    Promise.isCanonical = ReferencePromise_1.ReferencePromise.isCanonical;
    Promise.resolve = ReferencePromise_1.ReferencePromise.resolve;
    Promise.reject = ReferencePromise_1.ReferencePromise.reject;
    Promise.await = ReferencePromise_1.ReferencePromise.await;
    Promise.all = ReferencePromise_1.ReferencePromise.all;
    Promise.race = ReferencePromise_1.ReferencePromise.race;
    Promise.any = ReferencePromise_1.ReferencePromise.any;
    return Promise;
}());
exports.Promise = Promise;
exports.ReferencePromise = Promise;
var semaphore = __importStar(require("lib/Primitive/ReferencePromise/Semaphore"));
var throttler = __importStar(require("lib/Primitive/ReferencePromise/Throttler"));
(function (Promise) {
    Promise.Semaphore = semaphore.Semaphore;
    Promise.Throttler = throttler.Throttler;
})(Promise || (Promise = {}));
exports.Promise = Promise;
exports.ReferencePromise = Promise;
