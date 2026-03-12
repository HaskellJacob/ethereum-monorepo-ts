"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Null = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Null;
exports.Null = Null = (0, TypeGuard_1.TypeGuard)(function (target, success, error) { return (target === null ?
    success() :
    error(target)); }, function (target) { return (target === null); }, function () { return ['Null']; });
exports.default = Null;
