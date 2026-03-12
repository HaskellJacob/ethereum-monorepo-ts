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
exports.Int = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var TP = __importStar(require("lib/type-primitive"));
var Number_1 = require("lib/deprecated/type-guard/Number");
var Int = (function () {
    var Int;
    Int = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if ((0, Number_1.Number)(target) &&
            Math.floor(target) == target) {
            return success();
        }
        return error(target);
    }, function (target) { return ((0, Number_1.Number)(target) &&
        Math.floor(target) == target); }, function () { return ['Int']; });
    var Int_;
    Int_ = (function (value) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (Int(target) &&
                Math.abs(target - value) < globalThis.Number.EPSILON) {
                return success();
            }
            return error(target);
        }, function (target) { return (Int(target) &&
            Math.abs(target - value) < globalThis.Number.EPSILON); }, function () { return ['Int', value]; });
    });
    var IntRange;
    IntRange = (function (minValue, maxValue) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (Int(target) &&
                !(target < minValue) &&
                !(maxValue < target)) {
                return success();
            }
            return error(target);
        }, function (target) { return (Int(target) &&
            !(target < minValue) &&
            !(maxValue < target)); }, function () { return ['Int', minValue, maxValue]; });
    });
    var IntString;
    IntString = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (typeof target === 'string' &&
            Int(target = parseInt(target))) {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'string' &&
        Int(target = parseInt(target))); }, function () { return ['Int.String']; });
    var IntString_;
    IntString_ = (function (value) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (typeof target === 'string' &&
                Int(target = parseInt(target)) &&
                Math.abs(target - value) < globalThis.Number.EPSILON) {
                return success();
            }
            return error(target);
        }, function (target) { return (typeof target === 'string' &&
            Int(target = parseInt(target)) &&
            Math.abs(target - value) < globalThis.Number.EPSILON); }, function () { return ['Int.String', value]; });
    });
    var IntStringRange;
    IntStringRange = (function (minValue, maxValue) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (IntString(target) &&
                IntRange(minValue, maxValue)(target = parseInt(target))) {
                return success();
            }
            return error(target);
        }, function (target) { return (IntString(target) &&
            IntRange(minValue, maxValue)(target = parseInt(target))); }, function () { return ['Int.String', minValue, maxValue]; });
    });
    return TP.Object.assign(Int, {
        _: Int_,
        Range: IntRange,
        String: TP.Object.assign(IntString, {
            _: IntString_,
            Range: IntStringRange,
        }),
    });
})();
exports.Int = Int;
exports.default = Int;
