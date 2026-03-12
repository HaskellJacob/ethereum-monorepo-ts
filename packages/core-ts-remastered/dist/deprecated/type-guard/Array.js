"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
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
exports.Array = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var $T = __importStar(require("lib/type-primitive"));
var Array = (function () {
    var Array;
    Array = (function (guard) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (globalThis.Array.isArray(target)) {
                for (var i = 0, n = target.length; i ^ n; i++) {
                    var result = guard.validate(target[i]);
                    if (result.type === 'error') {
                        result.stackTrace.path.push(i);
                        return result;
                    }
                }
                return success();
            }
            return error(target);
        }, function (target) { return (globalThis.Array.isArray(target) &&
            target.every(function (value) { return guard(value); })); }, function (depth) { return ['Array', guard.tag(depth + 1)]; });
    });
    var Array_;
    Array_ = (function (numElems) {
        return function (guard) {
            return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
                if (globalThis.Array.isArray(target) &&
                    target.length == numElems) {
                    for (var i = 0, n = target.length; i ^ n; i++) {
                        var result = guard.validate(target[i]);
                        if (result.type === 'error') {
                            result.stackTrace.path.push(i);
                            return result;
                        }
                    }
                    return success();
                }
                return error(target);
            }, function (target) { return (globalThis.Array.isArray(target) &&
                target.length == numElems &&
                target.every(function (value) { return guard(value); })); }, function (depth) { return ['Array', numElems, guard.tag(depth + 1)]; });
        };
    });
    return $T.Object.assign(Array, {
        _: Array_,
    });
})();
exports.Array = Array;
exports.default = Array;
