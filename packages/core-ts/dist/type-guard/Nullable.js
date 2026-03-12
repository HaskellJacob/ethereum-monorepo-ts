"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Nullable = void 0;
var type_1 = require("lib/type-guard/type");
var Null_1 = require("lib/type-guard/Null");
var Nullable;
exports.Nullable = Nullable = (function (guard) {
    return (0, type_1.newTypeGuard)(function (target, success, error) {
        var result;
        if ((result = guard.validate(target)).type === 'success') {
            return success();
        }
        if ((result = Null_1.Null.validate(target)).type === 'success') {
            return success();
        }
        return error(target);
    }, function (target) { return (guard(target) || (0, Null_1.Null)(target)); }, function (depth) { return ['Optional', guard.tag(depth + 1)]; });
});
