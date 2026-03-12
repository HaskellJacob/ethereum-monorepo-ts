"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Undefined = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Undefined;
exports.Undefined = Undefined = (0, TypeGuard_1.TypeGuard)(function (target, success, error) { return (typeof target === 'undefined' ?
    success() :
    error(target)); }, function (target) { return (typeof target === 'undefined'); }, function () { return ['Undefined']; });
exports.default = Undefined;
