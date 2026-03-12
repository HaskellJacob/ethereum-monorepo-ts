"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepMerge = void 0;
var keys_1 = require("lib/type-primitive/Object/keys");
var common_1 = require("lib/common");
var deepMerge;
exports.deepMerge = deepMerge = function (target, source) {
    var deepMerge;
    deepMerge = (0, common_1.$define)(function (f) { return function (target, source, deepMerge) {
        if (deepMerge === void 0) { deepMerge = f(); }
        if (Array.isArray(source)) {
            return source.slice();
        }
        if (typeof source === 'object') {
            (0, keys_1.keys)(source).forEach(function (key) {
                if (!(key in target)) {
                    target[key] = {};
                }
                target[key] = deepMerge(target[key], source[key]);
            });
            return target;
        }
        return source;
    }; });
    return (0, common_1.$placeholder)(deepMerge(target, source));
};
