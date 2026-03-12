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
exports.StrictWeakOrdering = void 0;
var U = __importStar(require("lib/Util"));
var min;
min = function (less) { return function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    if (as.length == 0) {
        throw new Error("The minimum of a group of zero argument cannot be determined.");
    }
    var min;
    min = U.define(function (f) { return function (as, less, i, acc, min) {
        if (i === void 0) { i = 0; }
        if (acc === void 0) { acc = as[i]; }
        if (min === void 0) { min = f(); }
        var a = as[i];
        return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
    }; });
    min = U.trampoline_(function (min, as, less, i, acc) {
        if (i === void 0) { i = 0; }
        if (acc === void 0) { acc = as[i]; }
        var a = as[i];
        return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
    });
    return min(as, less);
}; };
var max;
max = function (less) { return function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    return (U.apply(U.create(function (a, b) { return less(b, a); }))(function (less) { return (min(less).apply(void 0, as)); }));
}; };
var less = function (a, b) { return a < b; };
var arrayLess = (function (less) { return function (as, bs) { return (as.length == 0 || bs.length == 0 || (U.apply(U.trampoline_(function (arrayLess, i, n, acc) {
    if (i === void 0) { i = 0; }
    if (n === void 0) { n = min(function (a, b) { return a < b; })(as.length, bs.length); }
    if (acc === void 0) { acc = true; }
    return (!acc || !(i ^ n) ? acc : arrayLess(i + 1, n, acc && less(as[i], bs[i])));
}))(function (_) { return _(); }))); }; });
var StrictWeakOrdering = {
    min: min,
    max: max,
    less: less,
    arrayLess: arrayLess,
};
exports.StrictWeakOrdering = StrictWeakOrdering;
