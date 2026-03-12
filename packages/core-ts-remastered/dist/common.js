"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extend = exports.initializeProperties = exports.memoizeEffect = exports.swap = exports.tryCatch = exports.pick = exports.downcast = exports.upcast = exports.cast = exports.call = exports.memoize = exports.define = exports.applyR = exports.applyL = exports.create_ = exports.create = exports.placeholder = void 0;
var placeholder;
exports.placeholder = placeholder = function (_) { return _; };
var create;
exports.create = create = function (_) { return _; };
var create_;
exports.create_ = create_ = function () { return function (_) { return _; }; };
var applyL;
exports.applyL = applyL = function (t) { return function (f) { return f(t); }; };
var applyR;
exports.applyR = applyR = function (f) { return function (a) { return applyL(f(a)); }; };
var define;
exports.define = define = (function (f) { return ((function (x) { return x(x); })(create(function (x) { return f(function () { return x(x); }); }))); });
var memoize;
exports.memoize = memoize = (function (f) {
    var a = f(function () { return a; });
    return a;
});
var call;
exports.call = call = (function (thisArg, method) {
    return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        var fn = method(thisArg);
        return fn.apply(thisArg, args);
    });
});
/**
 * Downcasting means the typecasting of a parent object to a child object. Downcasting cannot be implicit.
 */
var downcast;
exports.downcast = downcast = function (_) { return _; };
/**
 * Upcasting is the typecasting of a child object to a parent object. Upcasting can be done implicitly
 */
var upcast;
exports.upcast = upcast = function (_) { return _; };
var cast = downcast;
exports.cast = cast;
var swap = (function () { return function (values) {
    var prevKey = null;
    for (var key in values) {
        if (prevKey !== null) {
            var tmp = values[prevKey];
            values[prevKey] = values[key];
            values[key] = tmp;
        }
        prevKey = key;
    }
    return values;
}; });
exports.swap = swap;
var pick = (function (json) {
    var keys = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        keys[_i - 1] = arguments[_i];
    }
    var newJson = {};
    keys.forEach(function (key) {
        newJson[key] = json[key];
    });
    return newJson;
});
exports.pick = pick;
var tryCatch;
exports.tryCatch = tryCatch = (function (onTry, onSucceed, onFail) {
    var value = placeholder();
    var err = placeholder();
    var didFail = false;
    try {
        value = onTry();
    }
    catch (e) {
        didFail = true;
        err = e;
    }
    if (didFail) {
        return onFail(err);
    }
    return onSucceed(value);
});
var memoizeEffect;
exports.memoizeEffect = memoizeEffect = (function (fn) {
    var isInvoked = false;
    return 0 || (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        if (!isInvoked)
            (isInvoked = true, fn.apply(this, args));
    });
});
var initializeProperties;
exports.initializeProperties = initializeProperties = (function (a, b) {
    var k = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        k[_i - 2] = arguments[_i];
    }
    Object.assign(b, k.length ? pick.apply(void 0, __spreadArray([a], k, false)) : a);
});
var extend;
exports.extend = extend = function () { return function (_) { return _; }; };
