"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stringified = void 0;
var type_1 = require("lib/type-guard/type");
var Stringified;
exports.Stringified = Stringified = function (guard, parse) { return (guard.parse,
    (0, type_1.newTypeGuard)(function (target, success, error) {
        if (typeof target === 'string' &&
            guard(target = parse(target))) {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'string' &&
        guard(target = parse(target))); }, function (depth) { return ['Stringified', guard.tag(depth + 1)]; }, parse)); };
