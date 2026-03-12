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
exports.ReferencePromiseSymbols = exports.ReferencePromise = void 0;
var Class_1 = require("lib/Common/Class");
var U = __importStar(require("lib/Util"));
var P = __importStar(require("lib/Primitive"));
var PromiseSymbols = {
    Promise: Symbol('Promise<TResolved,TRejected>'),
    TResolved: Symbol('TResolved'),
    TRejected: Symbol('TRejected'),
    resolveReactions: Symbol('resolveReactions'),
    rejectReactions: Symbol('rejectReactions'),
    status: Symbol('status'),
    value: Symbol('value'),
    reason: Symbol('reason'),
};
exports.ReferencePromiseSymbols = PromiseSymbols;
var Promise = (function () {
    var Promise;
    Promise = function () { return (function () {
        var Promise = new Class_1.Class(function (executor) {
            var _this = this;
            if (executor === void 0) { executor = function () { }; }
            this[PromiseSymbols.Promise] = true;
            this[PromiseSymbols.TResolved] = U.placeholder();
            this[PromiseSymbols.TRejected] = U.placeholder();
            this[PromiseSymbols.status] = 'pending';
            this[PromiseSymbols.value] = U.placeholder();
            this[PromiseSymbols.reason] = U.placeholder();
            this[PromiseSymbols.resolveReactions] = [];
            this[PromiseSymbols.rejectReactions] = [];
            this.resolve = U.memoizeEffect(function (value) { return queueMicrotask(function () {
                if (_this[PromiseSymbols.status] !== 'pending') {
                    return;
                }
                if (PromiseAlias.isCanonical(value)) {
                    value.then(function (value) {
                        _this[PromiseSymbols.resolveReactions].forEach(function (reaction) { return reaction(value); });
                        _this[PromiseSymbols.status] = 'resolved';
                        _this[PromiseSymbols.value] = value;
                    }, function () { });
                }
                else {
                    _this[PromiseSymbols.resolveReactions].forEach(function (reaction) { return reaction(value); });
                    _this[PromiseSymbols.status] = 'resolved';
                    _this[PromiseSymbols.value] = value;
                }
            }); });
            this.reject = U.memoizeEffect(function (reason) { return queueMicrotask(function () {
                if (_this[PromiseSymbols.status] !== 'pending') {
                    return;
                }
                var rejectReactions = _this[PromiseSymbols.rejectReactions];
                if (rejectReactions.length == 0) {
                    //rejectReactions.push(reason => {throw reason});
                    rejectReactions.push(function (reason) {
                        console.error('An unhandled promise is encountered.');
                        console.error(reason);
                    });
                }
                rejectReactions.forEach(function (reaction) { return reaction(reason); });
                _this[PromiseSymbols.status] = 'rejected';
                _this[PromiseSymbols.reason] = reason;
            }); });
            try {
                executor(this.resolve, this.reject);
            }
            catch (reason) {
                this.reject(reason);
            }
        });
        Promise.prototype.then = function (onResolve, onReject) {
            if (onResolve === void 0) { onResolve = function (_) { return _; }; }
            if (onReject === void 0) { onReject = function (_) { throw _; }; }
            var nextPromise = new (PromiseAlias());
            var resolveReaction;
            var rejectReaction;
            resolveReaction = function (value) { return U.tryCatch(function () { return onResolve(value); }, function (promiseAble) {
                if (PromiseAlias.isCanonical(promiseAble)) {
                    promiseAble.then(nextPromise.resolve, nextPromise.reject);
                }
                else {
                    nextPromise.resolve(promiseAble);
                }
            }, function (reason) {
                nextPromise.reject(reason);
            }); };
            rejectReaction = function (reason) { return U.tryCatch(function () { return onReject(reason); }, function (promiseAble) {
                if (PromiseAlias.isCanonical(promiseAble)) {
                    promiseAble.then(nextPromise.resolve, nextPromise.reject);
                }
                else {
                    nextPromise.resolve(promiseAble);
                }
            }, function (reason) {
                nextPromise.reject(reason);
            }); };
            var status = this[PromiseSymbols.status];
            if (status === 'pending') {
                this[PromiseSymbols.resolveReactions].push(resolveReaction);
                this[PromiseSymbols.rejectReactions].push(rejectReaction);
            }
            else if (status === 'resolved') {
                resolveReaction(this[PromiseSymbols.value]);
            }
            else if (status === 'rejected') {
                rejectReaction(this[PromiseSymbols.reason]);
            }
            return nextPromise;
        };
        Promise.prototype.catch = function (onReject) {
            var nextPromise = this.then(undefined, onReject);
            return nextPromise;
        };
        return Promise;
    })(); };
    var isCanonical;
    isCanonical = function (target) { return (target !== undefined && target !== null && !!target[PromiseSymbols.Promise]); };
    var resolve;
    resolve = function (value) {
        if (value === undefined) {
            return new (Promise())(function (resolve) { return resolve(value); });
        }
        else if (PromiseAlias.isCanonical(value)) {
            return value;
        }
        return new (Promise())(function (resolve) { return resolve(value); });
    };
    var reject;
    reject = function (reason) { return (new (Promise())(function (_, reject) { return reject(reason); })); };
    var await;
    await = function (ms) { return (new (Promise())(function (resolve) {
        setTimeout(resolve, ms);
    })); };
    var all;
    all = function () {
        var promiseAbles = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseAbles[_i] = arguments[_i];
        }
        var nextPromise = new (Promise());
        var i = 0, n = promiseAbles.length;
        var values = U.placeholder([]);
        values.length = n;
        if (n == 0) {
            nextPromise.resolve(values);
        }
        else {
            promiseAbles.forEach(function (promiseAble, iPromiseAble) {
                PromiseAlias.resolve(promiseAble).then(function (value) {
                    values[iPromiseAble] = value;
                    if (!((++i) ^ n)) {
                        nextPromise.resolve(values);
                    }
                }, nextPromise.reject);
            });
        }
        return nextPromise;
    };
    all = function () {
        var promiseAbles = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseAbles[_i] = arguments[_i];
        }
        var nextPromise = new (Promise());
        var n = promiseAbles.length;
        var values = U.placeholder([]);
        values.length = n;
        if (n == 0) {
            nextPromise.resolve(values);
        }
        else {
            promiseAbles.reduce(function (promise, promiseAble, iPromisable) {
                promiseAble = resolve(promiseAble).then(function (value) { values[iPromisable] = value; }, nextPromise.reject);
                return promise.then(function () { return promiseAble; });
            }, resolve())
                .then(function () { return nextPromise.resolve(values); }, function () { });
        }
        return nextPromise;
    };
    var race;
    race = function () {
        var promiseAbles = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseAbles[_i] = arguments[_i];
        }
        var nextPromise = new (Promise());
        if (promiseAbles.length != 0) {
            promiseAbles.forEach(function (promiseAble) {
                resolve(promiseAble).then(nextPromise.resolve, nextPromise.reject);
            });
        }
        return nextPromise;
    };
    var any;
    any = function () {
        var promiseAbles = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseAbles[_i] = arguments[_i];
        }
        var nextPromise = new (Promise());
        var reasons = U.placeholder([]);
        var i = 0, n = promiseAbles.length;
        if (n == 0) {
            nextPromise.reject(reasons);
        }
        else {
            promiseAbles.forEach(function (promiseAble, iPromiseAble) {
                resolve(promiseAble).then(nextPromise.resolve, function (reason) {
                    reasons[iPromiseAble] = reason;
                    if (!((++i) ^ n)) {
                        nextPromise.reject(reasons);
                    }
                });
            });
        }
        return nextPromise;
    };
    return P.Object.assign(Promise, {
        isCanonical: isCanonical,
        resolve: resolve,
        reject: reject,
        await: await,
        all: all,
        race: race,
        any: any,
    });
})();
exports.ReferencePromise = Promise;
var PromiseAlias = Promise;
