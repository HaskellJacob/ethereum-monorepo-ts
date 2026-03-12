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
exports.SemaphoreMixin = exports.Semaphore = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var impl_1 = require("lib/data-structure/Promise/impl");
var impl_2 = require("lib/data-structure/CircularQueue/impl");
var SemaphoreInternalKeys = {
    Semaphore: Symbol(),
    concurrency: Symbol(),
    availability: Symbol(),
    resolveReactions: Symbol(),
    isLocked: Symbol(),
    dispatch: Symbol(),
};
var _ = SemaphoreInternalKeys;
var SemaphoreMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        var _a = this.ctorArgs()[0], concurrency = _a === void 0 ? this.Semaphore.static.concurrency : _a;
        this[_.Semaphore] = true;
        this[_.availability] = this[_.concurrency] = concurrency;
        this[_.resolveReactions] = new impl_2.CircularQueue.ES6();
    }), function (Semaphore) {
        Semaphore.prototype.Semaphore = (0, common_1.callMethod)(Semaphore, _);
        var Static = Semaphore.prototype.Semaphore.static;
        Static = Semaphore.prototype.Semaphore.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Semaphore] === true;
        });
        Static.concurrency = 2;
        Semaphore.prototype.new = function (concurrency) {
            return newSemaphore(this, concurrency);
        };
        Semaphore.prototype.newSemaphore = function (concurrency) {
            return this.new(concurrency);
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
        Semaphore.prototype.isIdle = function () {
            return this[_.availability] == this[_.concurrency];
        };
        Semaphore.prototype.acquire = function () {
            var promise;
            promise = new impl_1.Promise.ES6;
            this[_.resolveReactions].enqueue(promise.resolve);
            if (!this[_.isLocked]()) {
                this[_.dispatch]();
            }
            return promise;
        };
        /** incorrect */
        Semaphore.prototype.waitUntilIdle = function () {
            var promise;
            promise = new impl_1.Promise.ES6;
            var promises = [];
            this[_.resolveReactions].update(function (resolve) { return ((function () {
                var promise = new impl_1.Promise.ES6();
                promises.push(promise);
                return function (release) { return (promise.resolve(),
                    resolve(release)); };
            })()); });
            this[_.resolveReactions].enqueue(function (release) { return (impl_1.Promise.all.apply(impl_1.Promise, promises).then(function () { return promise.resolve(release); })); });
            if (!this[_.isLocked]()) {
                this[_.dispatch]();
            }
            return promise;
        };
        Semaphore.prototype.pollUntilIdle = function (poll) {
            var _this = this;
            var promise;
            promise = new impl_1.Promise.ES6;
            this[_.resolveReactions].enqueue($.Y(function (resolve) { return function (release) {
                if (_this[_.availability] == _this[_.concurrency] - 1) {
                    promise.resolve(release);
                }
                else {
                    poll(function () { return resolve(release); });
                }
            }; }));
            if (!this[_.isLocked]()) {
                this[_.dispatch]();
            }
            return promise;
        };
        return Semaphore;
    });
});
exports.SemaphoreMixin = SemaphoreMixin;
var Semaphore = (function () {
    var Semaphore;
    Semaphore = (function () {
        var Semaphore;
        Semaphore = (function () {
            return 0 ||
                $.applyL(SemaphoreSuper())($.applyR(function (_) { return SemaphoreMixin()(_); }))(function (_) { return _; });
        })();
        var cloneSemaphore = function () { return SemaphoreThunk(); };
        cloneSemaphore = function () {
            var NextSemaphore = SemaphoreThunk();
            var callMethod = NextSemaphore.prototype.Semaphore;
            $.Class.clone(Semaphore, NextSemaphore);
            NextSemaphore.prototype.Semaphore = callMethod;
            NextSemaphore.concurrency = Semaphore.concurrency;
            return NextSemaphore;
        };
        Semaphore.static = Semaphore.prototype.Semaphore.static;
        Semaphore.static.static = Semaphore.static;
        Semaphore.static.ES6 = Semaphore;
        Semaphore.static.clone = cloneSemaphore;
        Semaphore.static.hof = {};
        $.initializeProperties(Semaphore.static, Semaphore);
        return Semaphore;
    });
    var SemaphoreThunk = Semaphore;
    Semaphore.Super = (function () {
        return $.applyL(new $.Class(function (concurrency) {
            this.ctorArgs = function () { return [concurrency]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var SemaphoreSuper = Semaphore.Super;
    var Static = Semaphore().static;
    $.initializeProperties(Static, Semaphore, 'ES6', 'clone', 'is', 'hof', 'concurrency');
    return Semaphore;
})();
exports.Semaphore = Semaphore;
exports.default = Semaphore;
var newSemaphore = (function (thisArg, concurrency) {
    return new (thisArg.constructor /* || Semaphore<T0>()*/)(concurrency);
});
