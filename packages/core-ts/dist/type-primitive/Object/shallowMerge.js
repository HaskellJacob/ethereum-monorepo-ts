"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shallowMerge = void 0;
var keys_1 = require("lib/type-primitive/Object/keys");
var common_1 = require("lib/common");
var shallowMerge;
exports.shallowMerge = shallowMerge = (0, common_1.$define)(function (f) { return function (target, source, shallowMerge) {
    if (shallowMerge === void 0) { shallowMerge = f(); }
    var merged = target;
    (0, keys_1.keys)(source).forEach(function (key) {
        merged[key] = source[key];
    });
    return merged;
}; });
