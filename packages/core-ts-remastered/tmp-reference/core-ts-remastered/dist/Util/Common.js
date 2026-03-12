"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tryCatch = exports.pick = exports.swap = exports.define = exports.apply_ = exports.apply = exports.placeholder = exports.Tuple = exports.Bool = exports.String = exports.Number = exports.create_ = exports.create = void 0;
var create = (function (_) { return _; });
exports.create = create;
var create_ = (function () { return function (_) { return _; }; });
exports.create_ = create_;
var Number = function (_) { return _; };
exports.Number = Number;
var String = function (_) { return _; };
exports.String = String;
var Bool = function (_) { return _; };
exports.Bool = Bool;
var Tuple = function () {
    var _ = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        _[_i] = arguments[_i];
    }
    return _;
};
exports.Tuple = Tuple;
var placeholder = (function (_) { return _; });
exports.placeholder = placeholder;
/*
let apply: <T>(t: T) => <U>(f: (t: T) => U) => U = (
    t => f => f(t)
);
*/
var apply = (function (t) { return function (f) { return f(t); }; });
exports.apply = apply;
var apply_ = (function (f) { return function (a) { return apply(f(a)); }; });
exports.apply_ = apply_;
var define = (function (f) { return ((function (x) { return x(x); })(create(function (x) { return f(function () { return x(x); }); }))); });
exports.define = define;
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
exports.tryCatch = tryCatch;
exports.tryCatch = tryCatch = function (onTry, onSucceed, onFail) {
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
};
