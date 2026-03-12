"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bool = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Bool = (function () {
    return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
        if (typeof target === 'boolean')
            resolve(self);
        else
            reject(self);
    }; }; }, 'Bool', function (depth) { return ['Bool']; });
});
exports.Bool = Bool;
exports.default = Bool;
