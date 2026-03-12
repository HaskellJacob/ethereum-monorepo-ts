"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$memoizeEffect = exports.$memoize = void 0;
var memoizeSymbol = Symbol('memoize');
var memoizeEffectSymbol = Symbol('memoizeEffect');
var $memoize = function () {
    return function (fn) {
        return (function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            if (fn[memoizeSymbol]) {
                return fn[memoizeSymbol];
            }
            return fn[memoizeSymbol] = fn.apply(void 0, args);
        });
    };
};
exports.$memoize = $memoize;
var $memoizeEffect = (function (fn) {
    return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        if (!fn[memoizeEffectSymbol]) {
            fn[memoizeEffectSymbol] = true;
            return fn.apply(void 0, args);
        }
    });
});
exports.$memoizeEffect = $memoizeEffect;
