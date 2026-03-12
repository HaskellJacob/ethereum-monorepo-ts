"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.String = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var String = (function () {
    var String;
    String = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (typeof target === 'string') {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'string'); }, function () { return ['String']; });
    var String_;
    String_ =
        function (value) { return ((0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (String(target) &&
                target === value) {
                return success();
            }
            return error(target);
        }, function (target) { return (String(target) &&
            target === value); }, function () { return ['String', value]; })); };
    return Object.assign(String, {
        _: String_,
    });
})();
exports.String = String;
exports.default = String;
