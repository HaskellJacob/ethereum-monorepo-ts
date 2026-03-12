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
exports.SemaphoreSymbols = exports.Semaphore = void 0;
var ReferencePromise_1 = require("lib/Primitive/ReferencePromise");
var P = __importStar(require("lib/Primitive"));
var C = __importStar(require("lib/Common"));
var D = __importStar(require("lib/DataStructure"));
var SemaphoreSymbols = {
    Semaphore: Symbol('Semaphore'),
    concurrency: Symbol('concurrency'),
    availability: Symbol('availability'),
    resolveReactions: Symbol('resolveReactions'),
    isLocked: Symbol('isLocked'),
    dispatch: Symbol('dispatch'),
};
exports.SemaphoreSymbols = SemaphoreSymbols;
var _ = SemaphoreSymbols;
var Semaphore = (function () {
    var Semaphore;
    Semaphore = (function () {
        var Semaphore = new C.Class(function (concurrency) {
            this[_.Semaphore] = true;
            this[_.availability] = this[_.concurrency] = concurrency;
            this[_.resolveReactions] = new D.CircularQueueES6();
        });
        Semaphore.prototype.acquire = function () {
            var promise = new ReferencePromise_1.Promise();
            this[_.resolveReactions].enqueue(promise.resolve);
            if (!this[_.isLocked]()) {
                this[_.dispatch]();
            }
            return promise;
        };
        Semaphore.prototype[_.isLocked] = function () {
            return !(0 < this[_.availability]);
        };
        Semaphore.prototype[_.dispatch] = function () {
            var _this = this;
            if (0 < this[_.resolveReactions].size()) {
                var resolve = this[_.resolveReactions].dequeue();
                this[_.availability]--;
                resolve(function () {
                    _this[_.availability]++;
                    _this[_.dispatch]();
                });
            }
        };
        Semaphore.prototype.private = function (name) {
            return this[_[name]];
        };
        return Semaphore;
    })();
    return P.Object.assign(Semaphore, {});
})();
exports.Semaphore = Semaphore;
