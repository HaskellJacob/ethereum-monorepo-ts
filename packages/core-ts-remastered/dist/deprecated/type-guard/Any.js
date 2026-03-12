"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Any = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Any;
exports.Any = Any = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
    return success();
}, function (target) { return true; }, function () { return ['Any']; });
exports.default = Any;
