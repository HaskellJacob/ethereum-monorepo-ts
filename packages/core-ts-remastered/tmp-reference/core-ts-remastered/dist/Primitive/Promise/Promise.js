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
exports.Promise = void 0;
var Class_1 = require("lib/Common/Class");
var U = __importStar(require("lib/Util"));
var SymbolPromise = Symbol('Promise<TResolved>');
var SymbolTResolved = Symbol('TResolved');
var SymbolTRejected = Symbol('TRejected');
var Promise = (function () {
    var Promise = function () { return (function () {
        var Promise = new Class_1.Class(function (callback) {
            var _this = this;
            if (callback === void 0) { callback = function () { }; }
            this[SymbolPromise] = true;
            this[SymbolTResolved] = U.placeholder();
            this[SymbolTRejected] = U.placeholder();
            this._resolve = function () { };
            this._reject = function (reason) { };
            this._defaultReject = function (reason) { throw reason; };
            this._next = function (state, value, reason) {
                _this.state = state;
                if (state === 'resolved') {
                    if (PromiseAlias.isCanonical(value)) {
                        value.then(function (value) { return _this._resolve(_this.value = value); }, function (reason) {
                            _this._reject(_this.reason = reason);
                            _this._defaultReject(_this.reason);
                        });
                    }
                    else {
                        _this._resolve(_this.value = value);
                    }
                }
                else if (state === 'rejected') {
                    _this._reject(_this.reason = reason);
                    _this._defaultReject(_this.reason);
                }
            };
            this._isHead = 1;
            this.state = 'pending';
            this.value = U.placeholder();
            this.reason = U.placeholder();
            try {
                callback(this.resolve = U.memoizeEffect(function (value) { return queueMicrotask(function () { return _this._next('resolved', value, U.placeholder()); }); }), this.reject = U.memoizeEffect(function (reason) { return queueMicrotask(function () { return _this._next('rejected', U.placeholder(), reason); }); }));
            }
            catch (err) {
                this.resolve(err);
            }
        });
        Promise.prototype.then = function (onResolve, onReject) {
            var capability = new (PromiseAlias.Capability());
            capability.promise._isHead = 0;
            var resolve = function (value) {
                try {
                    var promiseLike = onResolve(value);
                    if (PromiseAlias.isCanonical(promiseLike)) {
                        promiseLike._isHead = 0;
                        promiseLike.then(function (value) { return capability.resolve(value); }, function (reason) { return capability.reject(reason); });
                    }
                    else {
                        capability.resolve(promiseLike);
                    }
                }
                catch (err) {
                    capability.reject(err);
                }
            };
            var reject = function (reason) {
                if (onReject) {
                    try {
                        var promiseLike = onReject(reason);
                        if (PromiseAlias.isCanonical(promiseLike)) {
                            promiseLike._isHead = 0;
                            promiseLike.then(function (value) { return capability.resolve(value); }, function (reason) { return capability.reject(reason); });
                        }
                        else {
                            capability.resolve(promiseLike);
                        }
                    }
                    catch (err) {
                        capability.reject(err);
                    }
                }
                else {
                    capability.reject(reason);
                }
            };
            if (this.state === 'pending') {
                /*this._resolve = resolve;
                this._reject = reject;*/
                this._resolve = U.apply(this._resolve)(function (thisResolve) { return function (value) {
                    thisResolve(value);
                    resolve(value);
                }; });
                this._defaultReject = function () { };
                this._reject = U.apply(this._reject)(function (thisReject) { return function (reason) {
                    //this._defaultReject = () => {};
                    thisReject(reason);
                    reject(reason);
                }; });
            }
            else if (this.state === 'resolved') {
                resolve(this.value);
            }
            else if (this.state === 'rejected') {
                reject(this.reason);
            }
            return capability.promise;
        };
        Promise.prototype.catch = function (onReject) {
            return this.then(function (_) { return _; }, onReject);
        };
        return Promise;
    })(); };
    var PromiseConstructor = (function (Promise, methods) { return Object.assign(Promise, methods); });
    return PromiseConstructor(Promise, {
        isCanonical: function (value) {
            return typeof value !== 'undefined' && value !== null && !!value[SymbolPromise];
        },
        Capability: function () { return PromiseCapability(); },
        resolve: function (promiseLike) {
            if (PromiseAlias.isCanonical(promiseLike)) {
                return promiseLike;
            }
            else if (promiseLike) {
                return new (PromiseAlias())(function (resolve) {
                    resolve(promiseLike);
                });
            }
            else {
                return new (PromiseAlias())(function (resolve) {
                    resolve(undefined);
                });
            }
        },
        reject: function (reason) {
            return new (PromiseAlias())(function (resolve, reject) {
                reject(reason);
            });
        },
        await: function (ms) { return new (PromiseAlias())(function (resolve, reject) {
            setTimeout(resolve, ms);
        }); },
        all: function () {
            var promises = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                promises[_i] = arguments[_i];
            }
            var promiseAll = new (PromiseAlias());
            var values = U.placeholder([]);
            values.length = promises.length;
            var promise = PromiseAlias.resolve();
            var _loop_1 = function (i, n) {
                /*for (let j = 0; j ^ n; j++) {
                  if (i ^ j) {
                    promises[i]._reject = U.apply(promises[i]._reject)(reject => reason => {
                      reject(reason);
                      promises[j].reject(reason);
                    });
                  }
                }*/
                promises[i]._resolve = U.apply(promises[i]._resolve)(function (resolve) { return function (value) {
                    resolve(value);
                    values[i] = value;
                }; });
                promises[i]._isHead = 0;
                promises[i]._defaultReject = function () { };
                promise = promise.then(function () { return promises[i]; }).then(function () { });
            };
            for (var i = 0, n = promises.length; i ^ n; i++) {
                _loop_1(i, n);
            }
            promise.then(function () { return promiseAll.resolve(values); }, function (reason) { return promiseAll.reject(reason); });
            return promiseAll;
        },
    });
})();
exports.Promise = Promise;
var PromiseAlias = Promise;
var PromiseCapability = (function () {
    var PromiseCapability = function () { return (function () {
        var PromiseCapability = new Class_1.Class(function () {
            var _this = this;
            this.promise = new (Promise())(function (resolve, reject) {
                _this.resolve = resolve;
                _this.reject = reject;
            });
        });
        return PromiseCapability;
    })(); };
    return PromiseCapability;
})();
