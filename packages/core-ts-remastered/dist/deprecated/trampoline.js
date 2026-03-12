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
exports.trampoline = exports.trampoline_ = void 0;
var $ = __importStar(require("lib/common"));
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
var trampoline;
exports.trampoline = trampoline = (function (f) {
    return function () {
        var as = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            as[_i] = arguments[_i];
        }
        return $.applyL((function (x) { return x(x); })($.create(function (x) { return function () {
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
        }; })))($.applyR(function (s) { return s.apply(void 0, as); }))(function (state) {
            while (isState(state)) {
                state = state.thunk();
            }
            return state;
        });
    };
});
var trampoline_;
exports.trampoline_ = trampoline_ = (function () {
    return function (f) {
        return function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return $.applyL((function (x) { return x(x); })($.create(function (x) { return function () {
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
            }; })))($.applyR(function (s) { return s.apply(void 0, as); }))(function (state) {
                while (isState(state)) {
                    state = state.thunk();
                }
                return state;
            });
        };
    };
});
var contTrampoline;
contTrampoline = (function (f) {
    return function (cont, acc) {
        var as = [];
        for (var _i = 2; _i < arguments.length; _i++) {
            as[_i - 2] = arguments[_i];
        }
        return trampoline_()(f).apply(void 0, __spreadArray([cont, acc], as, false));
    };
});
var contTrampoline_ = (function () { return function (f) { return function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    return (trampoline_()(f).apply(void 0, as));
}; }; });
