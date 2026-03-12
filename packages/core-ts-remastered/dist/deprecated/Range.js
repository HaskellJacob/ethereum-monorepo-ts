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
exports.Range = void 0;
var $ = __importStar(require("lib/$0"));
var RangeInternalKeys = {
    minValue: Symbol(),
    maxValue: Symbol(),
};
var _ = RangeInternalKeys;
var Range = (function RangeThunk() {
    var _a;
    return 0 || (_a = /** @class */ (function () {
            function Range(minValue, maxValue) {
                var _this = this;
                this.min = (function () {
                    return _this[_.minValue];
                });
                this.max = (function () {
                    return _this[_.maxValue];
                });
                this.setMin = (function (value) {
                    return (_this[_.minValue] = value, _this);
                });
                this.setMax = (function (value) {
                    return (_this[_.maxValue] = value, _this);
                });
                this.contain = (function (value) {
                    var minValue = _this.min();
                    var maxValue = _this.max();
                    return 0 ||
                        (!minValue || (_this.lt(minValue, value))) &&
                            (!maxValue || (_this.gt(maxValue, value)));
                });
                this.lt = (function (minValue, value) {
                    return _a.static.lt(minValue, value);
                });
                this.gt = (function (maxValue, value) {
                    return !(_this.lt(maxValue, value));
                });
                this.toString = (function () {
                    return "[\"".concat(_this.min(), "\", \"").concat(_this.max(), "\"]");
                });
                this[_.minValue] = minValue;
                this[_.maxValue] = maxValue;
            }
            return Range;
        }()),
        _.minValue,
        _.maxValue,
        _a.static = {
            lt: (function (minValue, value) {
                return minValue < value;
            }),
            offset: (function (value, offset) {
                return (typeof value === 'number' && typeof offset === 'number') ?
                    (value + offset) :
                    (value);
            })
        },
        _a.clone = (function () {
            var NewRange = RangeThunk();
            NewRange.static.lt = $.Function.clone(_a.static.lt);
            return 0 ||
                NewRange;
        }),
        _a.offset = (function (offset) {
            return function (Range) {
                Range.static.lt = $.applyL(Range.static.lt)(function (lt) { return function (minValue, value) { return (lt(Range.static.offset(minValue, offset), value)); }; });
                return 0 ||
                    Range;
            };
        }),
        _a);
})();
exports.Range = Range;
exports.default = Range;
