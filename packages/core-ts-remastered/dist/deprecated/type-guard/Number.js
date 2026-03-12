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
exports.Number = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var $T = __importStar(require("lib/type-primitive"));
var Number = (function () {
    var Number;
    Number = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (typeof target === 'number') {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'number' &&
        !isNaN(target)); }, function () { return ['Number']; });
    var Number_;
    Number_ = (function (value) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (Number(target) &&
                Math.abs(target - value) < globalThis.Number.EPSILON) {
                return success();
            }
            return error(target);
        }, function (target) { return (Number(target) &&
            Math.abs(target - value) < globalThis.Number.EPSILON); }, function () { return ['Number', value]; });
    });
    var NumberRange;
    NumberRange = (function (minValue, maxValue) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (Number(target) &&
                !(target < minValue) &&
                !(maxValue < target)) {
                return success();
            }
            return error(target);
        }, function (target) { return (Number(target) &&
            !(target < minValue) &&
            !(maxValue < target)); }, function () { return ['Number', minValue, maxValue]; });
    });
    var NumberString;
    NumberString = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (typeof target === 'string' &&
            Number(target = parseFloat(target))) {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'string' &&
        Number(target = parseFloat(target))); }, function () { return ['Number.String']; });
    var NumberString_;
    NumberString_ = (function (value) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (typeof target === 'string' &&
                Number(target = parseFloat(target)) &&
                Math.abs(target - value) < globalThis.Number.EPSILON) {
                return success();
            }
            return error(target);
        }, function (target) { return (typeof target === 'string' &&
            Number(target = parseFloat(target)) &&
            Math.abs(target - value) < globalThis.Number.EPSILON); }, function () { return ['Number.String', value]; });
    });
    var NumberStringRange;
    NumberStringRange = (function (minValue, maxValue) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (NumberString(target) &&
                NumberRange(minValue, maxValue)(target = parseFloat(target))) {
                return success();
            }
            return error(target);
        }, function (target) { return (NumberString(target) &&
            NumberRange(minValue, maxValue)(target = parseFloat(target))); }, function () { return ['Number.String', minValue, maxValue]; });
    });
    return $T.Object.assign(Number, {
        _: Number_,
        Range: NumberRange,
        String: $T.Object.assign(NumberString, {
            _: NumberString_,
            Range: NumberStringRange,
        }),
    });
})();
exports.Number = Number;
exports.default = Number;
