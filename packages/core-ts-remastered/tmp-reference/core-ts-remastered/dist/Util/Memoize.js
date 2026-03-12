"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.memoizeEffect = exports.memoize = void 0;
var SymbolMemoize = Symbol('memoize');
var SymbolMemoizeEffect = Symbol('memoizeEffect');
var memoize = function () {
    return function (fn) {
        return (function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            if (fn[SymbolMemoize]) {
            }
            return fn.apply(void 0, args);
        });
    };
};
exports.memoize = memoize;
var memoizeEffect = (function (fn) {
    return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        if (!fn[SymbolMemoizeEffect]) {
            fn[SymbolMemoizeEffect] = true;
            return fn.apply(void 0, args);
        }
    });
});
exports.memoizeEffect = memoizeEffect;
