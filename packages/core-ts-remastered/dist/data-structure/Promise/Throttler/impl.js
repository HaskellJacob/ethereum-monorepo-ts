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
exports.ThrottlerMixin = exports.Throttler = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var impl_1 = require("lib/data-structure/Promise/impl");
var impl_2 = require("lib/data-structure/CircularQueue/impl");
var ThrottlerInternalKeys = {
    Throttler: Symbol(),
    availability: Symbol(),
    concurrency: Symbol(),
    taskQueue: Symbol(),
    tryNext: Symbol(),
    isAvailable: Symbol(),
};
var _ = ThrottlerInternalKeys;
var ThrottlerMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        var _a = this.ctorArgs()[0], concurrency = _a === void 0 ? this.Throttler.static.concurrency : _a;
        this[_.Throttler] = true;
        this[_.availability] = this[_.concurrency] = concurrency;
        this[_.taskQueue] = new impl_2.CircularQueue.ES6;
    }), function (Throttler) {
        Throttler.prototype.Throttler = (0, common_1.callMethod)(Throttler, _);
        var Static = Throttler.prototype.Throttler.static;
        Static = Throttler.prototype.Throttler.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Throttler] === true;
        });
        Static.concurrency = 2;
        Throttler.prototype.new = function (concurrency) {
            return newThrottler(this, concurrency);
        };
        Throttler.prototype.newThrottler = function (concurrency) {
            return this.new(concurrency);
        };
        Throttler.prototype[_.isAvailable] = function () {
            return 0 < this[_.availability];
        };
        Throttler.prototype[_.tryNext] = function () {
            var _this = this;
            if (!this[_.taskQueue].isEmpty() && this[_.isAvailable]()) {
                var _a = this[_.taskQueue].dequeue(), resolve = _a.resolve, reject = _a.reject, fn_1 = _a.fn, args_1 = _a.args, thisArg_1 = _a.thisArg;
                this[_.availability]--;
                impl_1.Promise.resolve(function () { return new $.Function(fn_1).apply(thisArg_1, args_1); })
                    .then(function (f) { return f(); })
                    .then(resolve, reject)
                    .then(function () {
                    _this[_.availability]++;
                    _this[_.tryNext]();
                });
            }
        };
        Throttler.prototype.call = function (fn, args, thisArg) {
            var _this = this;
            if (thisArg === void 0) { thisArg = null; }
            return $.placeholder(new impl_1.Promise.ES6(function (resolve, reject) {
                _this[_.taskQueue].enqueue({ resolve: resolve, reject: reject, fn: fn, args: args, thisArg: thisArg });
                _this[_.tryNext]();
            }));
        };
        return Throttler;
    });
});
exports.ThrottlerMixin = ThrottlerMixin;
var Throttler = (function () {
    var Throttler;
    Throttler = (function () {
        var Throttler;
        Throttler = (function () {
            return 0 ||
                $.applyL(ThrottlerSuper())($.applyR(function (_) { return ThrottlerMixin()(_); }))(function (_) { return _; });
        })();
        var cloneThrottler = function () { return ThrottlerThunk(); };
        cloneThrottler = function () {
            var NextThrottler = ThrottlerThunk();
            var callMethod = NextThrottler.prototype.Throttler;
            $.Class.clone(Throttler, NextThrottler);
            NextThrottler.prototype.Throttler = callMethod;
            NextThrottler.concurrency = Throttler.concurrency;
            return NextThrottler;
        };
        Throttler.static = Throttler.prototype.Throttler.static;
        Throttler.static.static = Throttler.static;
        Throttler.static.ES6 = Throttler;
        Throttler.static.clone = cloneThrottler;
        Throttler.static.hof = {};
        $.initializeProperties(Throttler.static, Throttler);
        return Throttler;
    });
    var ThrottlerThunk = Throttler;
    Throttler.Super = (function () {
        return $.applyL(new $.Class(function (concurrency) {
            this.ctorArgs = function () { return [concurrency]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var ThrottlerSuper = Throttler.Super;
    $.initializeProperties(Throttler().static, Throttler, 'ES6', 'clone', 'is', 'hof', 'concurrency');
    return Throttler;
})();
exports.Throttler = Throttler;
exports.default = Throttler;
var newThrottler = (function (thisArg, concurrency) {
    return new (thisArg.constructor /* || Throttler<T0>()*/)(concurrency);
});
