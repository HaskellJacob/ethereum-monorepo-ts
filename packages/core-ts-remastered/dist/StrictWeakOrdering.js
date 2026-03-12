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
exports.StrictWeakOrdering = void 0;
var $ = __importStar(require("lib/$0"));
var StrictWeakOrdering = (function () {
    var min;
    min = (function (less) {
        return function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            if (as.length == 0) {
                throw new Error("The minimum of a group of zero argument cannot be determined.");
            }
            var min;
            min = $.Y(function (min) { return function (as, less, i, acc) {
                if (i === void 0) { i = 0; }
                if (acc === void 0) { acc = as[i]; }
                var a = as[i];
                return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
            }; });
            min = $.Y.trampoline($.Y.Gen_tailrec(function (min, _a) {
                var as = _a[0], less = _a[1], _b = _a[2], i = _b === void 0 ? 0 : _b, _c = _a[3], acc = _c === void 0 ? as[i] : _c;
                var a = as[i];
                return !(i ^ as.length) ? acc : less(a, acc) ? min(as, less, i + 1, a) : min(as, less, i + 1, acc);
            }));
            return min(as, less);
        };
    });
    var max;
    max = (function (less) {
        return function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return $.applyL($.create(function (a, b) { return less(b, a); }))(function (less) { return (min(less).apply(void 0, as)); });
        };
    });
    var arrayLess;
    arrayLess = (function (less) {
        return function (as, bs) { return (as.length == 0 || bs.length == 0 || ($.applyL($.Y.trampoline($.Y.Gen_tailrec(function (arrayLess, _a) {
            var _b = _a[0], i = _b === void 0 ? 0 : _b, _c = _a[1], n = _c === void 0 ? min(function (a, b) { return a < b; })(as.length, bs.length) : _c, _d = _a[2], acc = _d === void 0 ? true : _d;
            return (!acc || !(i ^ n) ? acc : arrayLess(i + 1, n, acc && less(as[i], bs[i])));
        })))(function (_) { return _(); }))); };
    });
    return {
        min: min,
        max: max,
        less: function (less) { return less; },
        arrayLess: arrayLess,
    };
})();
exports.StrictWeakOrdering = StrictWeakOrdering;
exports.default = StrictWeakOrdering;
