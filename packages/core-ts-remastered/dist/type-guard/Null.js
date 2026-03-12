"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Null = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Null = (function () {
    return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
        if (target === null)
            resolve(self);
        else
            reject(self);
    }; }; }, 'Null', function (depth) { return ['Null']; });
});
exports.Null = Null;
exports.default = Null;
