"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stringified = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Stringified;
exports.Stringified = Stringified = (function (guard, parse) {
    return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (typeof target === 'string' &&
            guard(target = parse(target))) {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'string' &&
        guard(target = parse(target))); }, function (depth) { return ['Stringified', guard.tag(depth + 1)]; }, parse);
});
exports.default = Stringified;
