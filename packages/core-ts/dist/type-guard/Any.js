"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Any = void 0;
var type_1 = require("lib/type-guard/type");
var Any;
exports.Any = Any = (0, type_1.newTypeGuard)(function (target, success, error) {
    return success();
}, function (target) { return true; }, function () { return ['Any']; });
