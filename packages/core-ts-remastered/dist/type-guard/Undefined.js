"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Undefined = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Undefined = (function () {
    return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
        if (typeof target === 'undefined')
            resolve(self);
        else
            reject(self);
    }; }; }, 'Undefined', function (depth) { return ['Undefined']; });
});
exports.Undefined = Undefined;
exports.default = Undefined;
