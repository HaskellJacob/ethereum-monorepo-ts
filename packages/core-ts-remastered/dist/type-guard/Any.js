"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Any = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Any = (function () {
    return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
        resolve(self);
    }; }; }, 'Any', function (depth) { return ['Any']; });
});
exports.Any = Any;
exports.default = Any;
