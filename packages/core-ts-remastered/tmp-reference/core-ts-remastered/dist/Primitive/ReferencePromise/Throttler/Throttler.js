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
exports.ThrottlerSymbols = exports.Throttler = void 0;
var ReferencePromise_1 = require("lib/Primitive/ReferencePromise");
var C = __importStar(require("lib/Common"));
var D = __importStar(require("lib/DataStructure"));
var ThrottlerSymbols = {
    Throttler: Symbol('Throttler'),
    availability: Symbol('availability'),
    concurrency: Symbol('concurrency'),
    taskQueue: Symbol('taskQueue'),
    tryNext: Symbol('tryNext'),
    isAvailable: Symbol('isAvailable'),
};
exports.ThrottlerSymbols = ThrottlerSymbols;
var _ = ThrottlerSymbols;
var Throttler = (function () {
    var Throttler;
    Throttler = (function () {
        var Throttler = new C.Class(function (concurrency) {
            this[_.Throttler] = true;
            this[_.availability] = this[_.concurrency] = concurrency;
            this[_.taskQueue] = new D.CircularQueueES6();
        });
        Throttler.prototype.call = function (fn, args, thisArg) {
            var _this = this;
            if (thisArg === void 0) { thisArg = null; }
            return new ReferencePromise_1.Promise(function (resolve, reject) {
                _this[_.taskQueue].enqueue({ resolve: resolve, reject: reject, fn: fn, args: args, thisArg: thisArg });
                _this[_.tryNext]();
            });
        };
        Throttler.prototype[_.isAvailable] = function () {
            return 0 < this[_.availability];
        };
        Throttler.prototype[_.tryNext] = function () {
            var _this = this;
            if (!this[_.taskQueue].isEmpty() && this[_.isAvailable]()) {
                var _a = this[_.taskQueue].dequeue(), resolve = _a.resolve, reject = _a.reject, fn_1 = _a.fn, args_1 = _a.args, thisArg_1 = _a.thisArg;
                this[_.availability]--;
                ReferencePromise_1.Promise.resolve(function () { return new C.Fn(fn_1).apply(thisArg_1, args_1); })
                    .then(function (f) { return f(); })
                    .then(resolve, reject)
                    .then(function () {
                    _this[_.availability]++;
                    _this[_.tryNext]();
                });
            }
        };
        return Throttler;
    })();
    return Throttler;
})();
exports.Throttler = Throttler;
