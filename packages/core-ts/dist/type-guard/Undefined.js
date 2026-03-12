"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Undefined = void 0;
var type_1 = require("lib/type-guard/type");
var Undefined;
exports.Undefined = Undefined = ((0, type_1.newTypeGuard)(function (target, success, error) { return (typeof target === 'undefined' ?
    success() :
    error(target)); }, function (target) { return (typeof target === 'undefined'); }, function () { return ['Undefined']; }));
