"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepMerge = exports.shallowMerge = void 0;
var U = __importStar(require("lib/Util"));
var Common_1 = require("lib/Primitive/Object/Common");
var shallowMerge;
exports.shallowMerge = shallowMerge;
exports.shallowMerge = shallowMerge = U.define(function (f) { return function (target, source, shallowMerge) {
    if (shallowMerge === void 0) { shallowMerge = f(); }
    var merged = target;
    (0, Common_1.keys)(source).forEach(function (key) {
        merged[key] = source[key];
    });
    return merged;
}; });
var deepMerge;
exports.deepMerge = deepMerge;
exports.deepMerge = deepMerge = function (target) {
    var sources = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        sources[_i - 1] = arguments[_i];
    }
    var deepMerge;
    deepMerge = U.define(function (f) { return function (target, source, deepMerge) {
        if (deepMerge === void 0) { deepMerge = f(); }
        if (Array.isArray(source)) {
            return source.slice();
        }
        if (typeof source === 'object') {
            (0, Common_1.keys)(source).forEach(function (key) {
                if (!(key in target)) {
                    target[key] = {};
                }
                target[key] = deepMerge(target[key], source[key]);
            });
            return target;
        }
        return source;
    }; });
    sources.forEach(function (source) {
        deepMerge(target, source);
    });
    return U.placeholder(target);
};
