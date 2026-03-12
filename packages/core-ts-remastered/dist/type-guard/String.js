"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.String = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var String = (function () {
    var String = (function () {
        return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
            if (typeof target === 'string') {
                resolve(self);
            }
            else {
                reject(self, new Error("String is required."));
            }
        }; }; }, 'String', function (depth) { return ['String']; });
    });
    var String_ = (function (str) {
        return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
            if (String().guard(target) &&
                target === str) {
                resolve(self);
            }
            else {
                reject(self, new Error("String \"".concat(str, "\" is required.")));
            }
        }; }; }, 'String', function (depth) { return ['String']; });
    });
    return Object.assign(String, {
        _: String_,
    });
})();
exports.String = String;
exports.default = String;
