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
exports.ThrottlerSymbols = exports.ThrottlerMixin = exports.Throttler = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var function_1 = require("lib/function");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var impl_1 = require("lib/primitive/Promise/impl");
var CircularQueue_1 = require("lib/data-structure/CircularQueue");
var ThrottlerSymbols = {
    Throttler: Symbol('Throttler'),
    availability: Symbol('Throttler.availability'),
    concurrency: Symbol('Throttler.concurrency'),
    taskQueue: Symbol('Throttler.taskQueue'),
    tryNext: Symbol('Throttler.tryNext'),
    isAvailable: Symbol('Throttler.isAvailable'),
};
exports.ThrottlerSymbols = ThrottlerSymbols;
var _ = ThrottlerSymbols;
var Throttler = (function () {
    var Throttler = (function () {
        return (0, common_1.$applyL)(ThrottlerSuper())((0, common_1.$applyR)(function (_) { return ThrottlerMixin()(_); }))(function (_) { return _; });
    });
    var ThrottlerSuper = (function () {
        return (0, common_1.$applyL)(new class_1.$Class(function (concurrency) {
            this[_.concurrency] = concurrency;
        }))((0, common_1.$applyR)(function (ThrottlerSuper) {
            ThrottlerSuper.prototype.concurrency = function () {
                return this[_.concurrency];
            };
            ThrottlerSuper.prototype.newThrottler = function (concurrency) { return (new (Throttler())(concurrency)); };
            return ThrottlerSuper;
        }))(function (_) { return _; });
    });
    return TP.Object.assign(Throttler, (0, common_1.$create)({
        Super: ThrottlerSuper,
    }));
})();
exports.Throttler = Throttler;
var ThrottlerMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.Throttler] = true;
        this[_.availability] = this[_.concurrency] = this.concurrency();
        this[_.taskQueue] = new CircularQueue_1.CircularQueue();
    }), function (Throttler) {
        Throttler.prototype.Throttler = function (key) {
            return this[_[key]];
        };
        Throttler.prototype[_.isAvailable] = function () {
            return 0 < this[_.availability];
        };
        Throttler.prototype[_.tryNext] = function () {
            var _this = this;
            if (!this[_.taskQueue].isEmpty() && this[_.isAvailable]()) {
                var _a = this[_.taskQueue].dequeue(), resolve = _a.resolve, reject = _a.reject, fn_1 = _a.fn, args_1 = _a.args, thisArg_1 = _a.thisArg;
                this[_.availability]--;
                impl_1.$Promise.resolve(function () { return new function_1.$Fn(fn_1).apply(thisArg_1, args_1); })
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
            return new ((0, impl_1.$Promise)())(function (resolve, reject) {
                _this[_.taskQueue].enqueue({ resolve: resolve, reject: reject, fn: fn, args: args, thisArg: thisArg });
                _this[_.tryNext]();
            });
        };
        return Throttler;
    });
});
exports.ThrottlerMixin = ThrottlerMixin;
