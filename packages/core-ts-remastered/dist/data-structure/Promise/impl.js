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
exports.PromiseMixin = exports.Promise = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var PromiseInternalKeys = {
    Promise: Symbol(),
    resolveReactions: Symbol(),
    rejectReactions: Symbol(),
    status: Symbol(),
    value: Symbol(),
    reason: Symbol(),
};
var _ = PromiseInternalKeys;
var PromiseMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.Promise] = true;
        this[_.status] = 'pending';
        this[_.resolveReactions] = [];
        this[_.rejectReactions] = [];
        this[_.value] = $.placeholder();
        this[_.reason] = $.placeholder();
        this.resolve = new $.Function(this.resolve).bind(this);
        this.resolve = $.memoizeEffect(this.resolve);
        this.reject = new $.Function(this.reject).bind(this);
        this.reject = $.memoizeEffect(this.reject);
        var _a = this.ctorArgs()[0], execute = _a === void 0 ? function () { } : _a;
        try {
            execute(this.resolve, this.reject);
        }
        catch (err) {
            this.reject(err);
        }
    }), function (Promise) {
        Promise.prototype.Promise = (0, common_1.callMethod)(Promise, _);
        var Static = Promise.prototype.Promise.static;
        Static = Promise.prototype.Promise.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Promise] === true;
        });
        var isPromise = Static.is;
        Static.resolve = (function (value) {
            if (value === void 0) { value = undefined; }
            var optional = value;
            if (isPromise(optional)) {
                return 0 ||
                    optional;
            }
            return 0 ||
                new (Static.ES6)(function (resolve) { return resolve(value); });
        });
        Static.reject = (function (reason) {
            return new (Static.ES6)(function (_, reject) { return reject(reason); });
        });
        Static.await = (function (execute) {
            return new (Static.ES6)(execute);
        });
        Static.all = (function () {
            var optionals = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                optionals[_i] = arguments[_i];
            }
            var next = new (Static.ES6);
            var i = 0, n = optionals.length;
            var values = $.placeholder([]);
            values.length = n;
            if (n == 0) {
                next.resolve(values);
            }
            else {
                optionals.forEach(function (optional, iOptional) {
                    Static.resolve(optional)
                        .then(function (value) {
                        values[iOptional] = value;
                        if (!((++i) ^ n)) {
                            next.resolve(values);
                        }
                    }, next.reject);
                });
            }
            return 0 ||
                next;
        });
        Static.race = (function () {
            var optionals = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                optionals[_i] = arguments[_i];
            }
            var next = new (Static.ES6);
            if (optionals.length != 0) {
                optionals.forEach(function (optional) {
                    Static.resolve(optional)
                        .then(next.resolve, next.reject);
                });
            }
            return 0 ||
                next;
        });
        Static.any = (function () {
            var optionals = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                optionals[_i] = arguments[_i];
            }
            var next = new (Static.ES6);
            var reasons = $.placeholder([]);
            var i = 0, n = optionals.length;
            if (n == 0) {
                next.reject(reasons);
            }
            else {
                reasons.length = n;
                optionals.forEach(function (optional, iOptional) {
                    Static.resolve(optional)
                        .then(next.resolve, function (reason) {
                        reasons[iOptional] = reason;
                        if (!((++i) ^ n)) {
                            next.reject(reasons);
                        }
                    });
                });
            }
            return 0 ||
                next;
        });
        Promise.prototype.resolve = function () {
            var _this = this;
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var value = args[0];
            var onResolve = (function (value) {
                _this[_.resolveReactions].forEach(function (reaction) { return reaction(value); });
                _this[_.status] = 'resolved';
                _this[_.value] = value;
            });
            queueMicrotask(function () {
                if (_this[_.status] === 'pending') {
                    if (isPromise(value)) {
                        value.then(onResolve, function () { });
                    }
                    else {
                        onResolve(value);
                    }
                }
            });
        };
        Promise.prototype.reject = function (reason) {
            var _this = this;
            var onReject = (function (reason) {
                _this[_.rejectReactions].forEach(function (reaction) { return reaction(reason); });
                _this[_.status] = 'rejected';
                _this[_.reason] = reason;
            });
            queueMicrotask(function () {
                if (_this[_.status] === 'pending') {
                    var _a = _this, _b = _.rejectReactions, rejectReactions = _a[_b];
                    if (rejectReactions.length == 0) {
                        //rejectReactions.push(reason => {throw reason});
                        rejectReactions.push(function (reason) {
                            console.error('An unhandled promise is encountered.');
                            console.error(reason);
                        });
                    }
                    onReject(reason);
                }
            });
        };
        Promise.prototype.new = function (execute) {
            return newPromise(this, execute);
        };
        Promise.prototype.newPromise = function (execute) {
            return this.new(execute);
        };
        Promise.prototype.then = function (onResolve, onReject) {
            if (onResolve === void 0) { onResolve = function (_) { return _; }; }
            if (onReject === void 0) { onReject = function (_) { throw _; }; }
            var next = this.newPromise();
            var resolveReaction;
            resolveReaction = (function (value) {
                return $.tryCatch(function () { return onResolve(value); }, function (value) {
                    if (isPromise(value)) {
                        value.then(next.resolve, next.reject);
                    }
                    else {
                        next.resolve(value);
                    }
                }, function (err) {
                    next.reject(err);
                });
            });
            var rejectReaction;
            rejectReaction = (function (reason) {
                return $.tryCatch(function () { return onReject(reason); }, function (value) {
                    if (isPromise(value)) {
                        value.then(next.resolve, next.reject);
                    }
                    else {
                        next.resolve(value);
                    }
                }, function (err) {
                    next.reject(err);
                });
            });
            var _a = this, _b = _.status, status = _a[_b];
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
            return 0 ||
                next;
        };
        Promise.prototype.catch =
            function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                var onReject = args[0];
                return 0 ||
                    this.then(undefined, onReject);
            };
        return Promise;
    });
});
exports.PromiseMixin = PromiseMixin;
var Promise = (function () {
    var Promise;
    Promise = (function () {
        var Promise;
        Promise = (function () {
            var Promise;
            Promise = ($.applyL(PromiseSuper())($.applyR(function (_) { return PromiseMixin()(_); }))(function (_) { return _; }));
            return Promise;
        })();
        var clonePromise = function () {
            var NextPromise = PromiseThunk();
            var callMethod = NextPromise.prototype.Promise;
            $.Class.clone(Promise, NextPromise);
            NextPromise.prototype.Promise = callMethod;
            return NextPromise;
        };
        Promise.static = Promise.prototype.Promise.static;
        Promise.static.static = Promise.static;
        Promise.static.ES6 = Promise;
        Promise.static.clone = clonePromise;
        $.initializeProperties(Promise.static, Promise);
        return Promise;
    });
    var PromiseThunk = Promise;
    Promise.Super = (function () {
        return $.applyL(new $.Class(function (execute) {
            this.ctorArgs = function () { return [execute]; };
        }))($.applyR(function (PromiseSuper) {
            PromiseSuper.prototype.ctorArgs = function () { throw new ReferenceError; };
            return PromiseSuper;
        }))(function (_) { return _; });
    });
    var PromiseSuper = Promise.Super;
    var Static = Promise().static;
    Object.assign(Promise, Static);
    return Promise;
})();
exports.Promise = Promise;
var newPromise = (function (thisArg, execute) {
    return new (thisArg.constructor /* || Promise<T0, T1>()*/)(execute);
});
exports.default = Promise;
