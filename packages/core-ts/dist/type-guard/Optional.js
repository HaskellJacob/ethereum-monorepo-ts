"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Optional = void 0;
var type_1 = require("lib/type-guard/type");
var Undefined_1 = require("lib/type-guard/Undefined");
var Optional;
exports.Optional = Optional = (function (guard) {
    return (0, type_1.newTypeGuard)(function (target, success, error) {
        var result;
        if ((result = guard.validate(target)).type === 'success') {
            return success();
        }
        if ((result = Undefined_1.Undefined.validate(target)).type === 'success') {
            return success();
        }
        return error(target);
    }, function (target) { return (guard(target) || (0, Undefined_1.Undefined)(target)); }, function (depth) { return ['Optional', guard.tag(depth + 1)]; });
});
