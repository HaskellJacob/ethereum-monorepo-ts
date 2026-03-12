"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Number = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Number = (function () {
    return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
        if (typeof target === 'number')
            resolve(self);
        else
            reject(self);
    }; }; }, 'Number', function (depth) { return ['Number']; });
});
exports.Number = Number;
exports.default = Number;
