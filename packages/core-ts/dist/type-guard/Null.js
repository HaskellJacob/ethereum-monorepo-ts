"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Null = void 0;
var type_1 = require("lib/type-guard/type");
var Null;
exports.Null = Null = ((0, type_1.newTypeGuard)(function (target, success, error) { return (target === null ?
    success() :
    error(target)); }, function (target) { return (target === null); }, function () { return ['Null']; }));
