"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Equal = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Equal = (function () {
    return function (value) {
        return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
            if (target === value)
                resolve(self);
            else
                reject(self);
        }; }; }, 'Equal', function (depth) { return ['Equal', [value]]; });
    };
});
exports.Equal = Equal;
exports.default = Equal;
