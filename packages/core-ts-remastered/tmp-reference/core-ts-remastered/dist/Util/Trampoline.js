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
exports.contTrampoline = exports.trampoline = exports.trampoline_ = void 0;
var Common_1 = require("lib/Util/Common");
var rec = function (f) {
    var as = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        as[_i - 1] = arguments[_i];
    }
    return ({
        rec: rec,
        thunk: function () { return f.apply(void 0, as); },
    });
};
var isState = function (state) { return typeof state !== 'undefined' && state !== null && state.rec === rec; };
var trampoline_ = (function (f) { return function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    return ((0, Common_1.apply)((function (x) { return x(x); })((0, Common_1.create)(function (x) { return function () {
        var as = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            as[_i] = arguments[_i];
        }
        return ((function (s) {
            if (s === void 0) { s = function () {
                var as = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    as[_i] = arguments[_i];
                }
                return x(x).apply(void 0, as);
            }; }
            return (rec(function () { return f.apply(void 0, __spreadArray([s], as, false)); }));
        })());
    }; })))((0, Common_1.apply_)(function (s) { return s.apply(void 0, as); }))(function (state) {
        while (isState(state)) {
            state = state.thunk();
        }
        return state;
    }));
}; });
exports.trampoline_ = trampoline_;
var trampoline = (function () { return function (f) { return function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    return ((0, Common_1.apply)((function (x) { return x(x); })((0, Common_1.create)(function (x) { return function () {
        var as = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            as[_i] = arguments[_i];
        }
        return ((function (s) {
            if (s === void 0) { s = function () {
                var as = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    as[_i] = arguments[_i];
                }
                return x(x).apply(void 0, as);
            }; }
            return (rec(function () { return f.apply(void 0, as)(s); }));
        })());
    }; })))((0, Common_1.apply_)(function (s) { return s.apply(void 0, as); }))(function (state) {
        while (isState(state)) {
            state = state.thunk();
        }
        return state;
    }));
}; }; });
exports.trampoline = trampoline;
var contTrampoline = (function (f) { return function (cont, acc) {
    var as = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        as[_i - 2] = arguments[_i];
    }
    return (trampoline()(f).apply(void 0, __spreadArray([cont, acc], as, false)));
}; });
exports.contTrampoline = contTrampoline;
var contTrampoline_ = (function () { return function (f) { return function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    return (trampoline()(f).apply(void 0, as));
}; }; });
