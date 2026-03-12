"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Array = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Undefined_1 = require("@jacob-haskell-curry/core/type-guard/Undefined");
var Array = (function () {
    var Array_ = (function (numElems) {
        return function (guard) {
            return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject, trNext) {
                if (globalThis.Array.isArray(target) &&
                    ((0, Undefined_1.Undefined)().guard(numElems) || numElems == target.length)) {
                    var n_1 = target.length;
                    ;
                    (function loop(i, next) {
                        if (i === void 0) { i = 0; }
                        if (next === void 0) { next = trNext(function () { return loop(i + 1); }); }
                        if (i == n_1) {
                            resolve(self);
                        }
                        else {
                            guard.validate(target[i])(next, reject, trNext);
                        }
                    })();
                }
                else {
                    reject(self);
                }
            }; }; }, 'Array', function (depth) { return ['Array', guard.fullTag(depth + 1)]; })
                .own(guard);
        };
    });
    var Array = Array_();
    return Object.assign(Array, {
        _: Array_,
    });
})();
exports.Array = Array;
exports.default = Array;
