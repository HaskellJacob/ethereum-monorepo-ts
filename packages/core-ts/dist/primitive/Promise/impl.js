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
exports.$Promise = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var ArrayProxy_1 = require("lib/primitive/ArrayProxy");
var $PromiseSymbols = {
    Promise: Symbol('Promise TResolved TRejected'),
    TResolved: Symbol('TResolved'),
    TRejected: Symbol('TRejected'),
    resolveReactions: Symbol('resolveReactions'),
    rejectReactions: Symbol('rejectReactions'),
    status: Symbol('status'),
    value: Symbol('value'),
    reason: Symbol('reason'),
};
var _ = $PromiseSymbols;
var $Promise = (function () {
    var $Promise = (function () {
        return (0, common_1.$applyL)($PromiseSuper())((0, common_1.$applyR)(function (_) { return $PromiseMixin()(_); }))(function (_) { return _; });
    });
    var $PromiseSuper = (function () {
        return (0, common_1.$applyL)(new class_1.$Class(function (executor) {
            if (executor === void 0) { executor = function () { }; }
            this.executor = executor;
        }))((0, common_1.$applyR)(function ($PromiseSuper) {
            $PromiseSuper.prototype.new$Promise = function (executor) { return (new ($Promise())(executor)); };
            return $PromiseSuper;
        }))(function (_) { return _; });
    });
    var is$Promise;
    is$Promise = function (target) { return (target !== undefined && target !== null && !!target[_.Promise]); };
    var resolve;
    resolve = function (value) {
        if (value === undefined) {
            return new ($Promise())(function (resolve) { return resolve(value); });
        }
        else if (is$Promise(value)) {
            return value;
        }
        return new ($Promise())(function (resolve) { return resolve(value); });
    };
    var reject;
    reject = function (reason) { return (new ($Promise())(function (_, reject) { return reject(reason); })); };
    var await;
    await = function (ms) { return (new ($Promise())(function (resolve) {
        setTimeout(resolve, ms);
    })); };
    var all;
    all = function () {
        var promiseMaybes = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseMaybes[_i] = arguments[_i];
        }
        var nextPromise = new ($Promise());
        var i = 0, n = promiseMaybes.length;
        var values = (0, common_1.$placeholder)([]);
        values.length = n;
        if (n == 0) {
            nextPromise.resolve(values);
        }
        else {
            new ArrayProxy_1.Array(promiseMaybes).forEach(function (promiseMaybe, iPromiseAble) {
                Promise.resolve(promiseMaybe).then(function (value) {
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
        var promiseMaybes = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseMaybes[_i] = arguments[_i];
        }
        var nextPromise = new ($Promise());
        var n = promiseMaybes.length;
        var values = (0, common_1.$placeholder)([]);
        values.length = n;
        if (n == 0) {
            nextPromise.resolve(values);
        }
        else {
            new ArrayProxy_1.Array(promiseMaybes).reduceL(Promise.resolve(), function (promise, promiseMaybe, iPromiseMaybe) {
                promiseMaybe = resolve(promiseMaybe).then(function (value) { values[iPromiseMaybe] = value; }, nextPromise.reject);
                return promise.then(function () { return promiseMaybe; }).then(function () { });
            })
                .then(function () { return nextPromise.resolve(values); }, function () { });
        }
        return nextPromise;
    };
    var race;
    race = function () {
        var promiseMaybes = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseMaybes[_i] = arguments[_i];
        }
        var nextPromise = new ($Promise());
        if (promiseMaybes.length != 0) {
            new ArrayProxy_1.Array(promiseMaybes).forEach(function (promiseMaybe) {
                Promise.resolve(promiseMaybe).then(nextPromise.resolve, nextPromise.reject);
            });
        }
        return nextPromise;
    };
    var any;
    any = function () {
        var promiseMaybes = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            promiseMaybes[_i] = arguments[_i];
        }
        var nextPromise = new ($Promise());
        var reasons = (0, common_1.$placeholder)([]);
        var i = 0, n = promiseMaybes.length;
        if (n == 0) {
            nextPromise.reject(reasons);
        }
        else {
            new ArrayProxy_1.Array(promiseMaybes).forEach(function (promiseMaybe, iPromiseMaybe) {
                Promise.resolve(promiseMaybe).then(nextPromise.resolve, function (reason) {
                    reasons[iPromiseMaybe] = reason;
                    if (!((++i) ^ n)) {
                        nextPromise.reject(reasons);
                    }
                });
            });
        }
        return nextPromise;
    };
    return TP.Object.assign($Promise, (0, common_1.$create)({
        Super: $PromiseSuper,
        is: is$Promise,
        resolve: resolve,
        reject: reject,
        await: await,
        all: all,
        race: race,
        any: any,
    }));
})();
exports.$Promise = $Promise;
var $PromiseMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        var _this = this;
        this[_.Promise] = true;
        this[_.resolveReactions] = new ArrayProxy_1.Array();
        this[_.rejectReactions] = new ArrayProxy_1.Array();
        this[_.status] = 'pending';
        this[_.value] = (0, common_1.$placeholder)();
        this[_.reason] = (0, common_1.$placeholder)();
        this.resolve = function (value) { return queueMicrotask(function () {
            if (_this[_.status] !== 'pending') {
                return;
            }
            if ($Promise.is(value)) {
                value.then(function (value) {
                    _this[_.resolveReactions].forEach(function (reaction) { return reaction(value); });
                    _this[_.status] = 'resolved';
                    _this[_.value] = value;
                }, function () { });
            }
            else {
                _this[_.resolveReactions].forEach(function (reaction) { return reaction(value); });
                _this[_.status] = 'resolved';
                _this[_.value] = value;
            }
        }); };
        this.reject = function (reason) { return queueMicrotask(function () {
            if (_this[_.status] !== 'pending') {
                return;
            }
            var rejectReactions = _this[_.rejectReactions];
            if (rejectReactions.length == 0) {
                //rejectReactions.push(reason => {throw reason});
                rejectReactions.push(function (reason) {
                    console.error('An unhandled promise is encountered.');
                    console.error(reason);
                });
            }
            rejectReactions.forEach(function (reaction) { return reaction(reason); });
            _this[_.status] = 'rejected';
            _this[_.reason] = reason;
        }); };
        try {
            this.executor(this.resolve, this.reject);
        }
        catch (reason) {
            this.reject(reason);
        }
    }), function ($Promise) {
        $Promise.prototype.then = function (onResolve, onReject) {
            if (onResolve === void 0) { onResolve = function (_) { return _; }; }
            if (onReject === void 0) { onReject = function (_) { throw _; }; }
            var nextPromise = this.new$Promise();
            var resolveReaction;
            var rejectReaction;
            resolveReaction = function (value) { return (0, common_1.$tryCatch)(function () { return onResolve(value); }, function (promiseMaybe) {
                if (Promise.is(promiseMaybe)) {
                    promiseMaybe.then(nextPromise.resolve, nextPromise.reject);
                }
                else {
                    nextPromise.resolve(promiseMaybe);
                }
            }, function (reason) {
                nextPromise.reject(reason);
            }); };
            rejectReaction = function (reason) { return (0, common_1.$tryCatch)(function () { return onReject(reason); }, function (promiseMaybe) {
                if (Promise.is(promiseMaybe)) {
                    promiseMaybe.then(nextPromise.resolve, nextPromise.reject);
                }
                else {
                    nextPromise.resolve(promiseMaybe);
                }
            }, function (reason) {
                nextPromise.reject(reason);
            }); };
            var status = this[_.status];
            if (status === 'pending') {
                this[_.resolveReactions].push(resolveReaction);
                this[_.rejectReactions].push(rejectReaction);
            }
            else if (status === 'resolved') {
                resolveReaction(this[_.value]);
            }
            else if (status === 'rejected') {
                rejectReaction(this[_.reason]);
            }
            return nextPromise;
        };
        $Promise.prototype.catch = function (onReject) {
            var nextPromise = this.then(undefined, onReject);
            return nextPromise;
        };
        return $Promise;
    });
});
var Promise = $Promise;
