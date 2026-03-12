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
exports.SemaphoreSymbols = exports.SemaphoreMixin = exports.Semaphore = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var impl_1 = require("lib/primitive/Promise/impl");
var CircularQueue_1 = require("lib/data-structure/CircularQueue");
var SemaphoreSymbols = {
    Semaphore: Symbol('Semaphore'),
    concurrency: Symbol('Semaphore.concurrency'),
    availability: Symbol('Semaphore.availability'),
    resolveReactions: Symbol('Semaphore.resolveReactions'),
    isLocked: Symbol('Semaphore.isLocked'),
    dispatch: Symbol('Semaphore.dispatch'),
};
exports.SemaphoreSymbols = SemaphoreSymbols;
var _ = SemaphoreSymbols;
var Semaphore = (function () {
    var Semaphore = (function () {
        return (0, common_1.$applyL)(SemaphoreSuper())((0, common_1.$applyR)(function (_) { return SemaphoreMixin()(_); }))(function (_) { return _; });
    });
    var SemaphoreSuper = (function () {
        return (0, common_1.$applyL)(new class_1.$Class(function (concurrency) {
            this[_.concurrency] = concurrency;
        }))((0, common_1.$applyR)(function (SemaphoreSuper) {
            SemaphoreSuper.prototype.concurrency = function () {
                return this[_.concurrency];
            };
            SemaphoreSuper.prototype.newSemaphore = function (concurrency) { return (new ($Semaphore())(concurrency)); };
            return SemaphoreSuper;
        }))(function (_) { return _; });
    });
    return TP.Object.assign(Semaphore, (0, common_1.$create)({
        Super: SemaphoreSuper,
    }));
})();
exports.Semaphore = Semaphore;
var SemaphoreMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.Semaphore] = true;
        this[_.availability] = this[_.concurrency] = this.concurrency();
        this[_.resolveReactions] = new CircularQueue_1.CircularQueue();
    }), function (Semaphore) {
        Semaphore.prototype.Semaphore = function (key) {
            return this[_[key]];
        };
        Semaphore.prototype.acquire = function () {
            var promise = new ((0, impl_1.$Promise)())();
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
        return Semaphore;
    });
});
exports.SemaphoreMixin = SemaphoreMixin;
var $Semaphore = Semaphore;
