"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rename = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Rename = (function (tag, fullTag) {
    return function (guard) {
        return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject, trNext) {
            guard.validate(target)(resolve, reject, trNext);
        }; }; }, tag, fullTag);
    };
});
exports.Rename = Rename;
exports.default = Rename;
