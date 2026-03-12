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
exports.RangeMixin = exports.Range = void 0;
var TG = __importStar(require("lib/type-guard"));
var $ = __importStar(require("lib/$1"));
var common_1 = require("lib/data-structure/common");
var RangeInternalKeys = {
    Range: Symbol(),
    lt: Symbol(),
    gt: Symbol(),
    add: Symbol(),
};
var _ = RangeInternalKeys;
var RangeMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        var _a = this.ctorArgs(), min = _a[0], max = _a[1];
        this[_.Range] = true;
        this.min = TG.Undefined().guard(min) ? min : this.middleware(min);
        this.max = TG.Undefined().guard(max) ? max : this.middleware(max);
    }), function (Range) {
        Range.prototype.Range = (0, common_1.callMethod)(Range, _);
        var Static = Range.prototype.Range.static;
        Static = Range.prototype.Range.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Range] === true;
        });
        var isRange = Static.is;
        Static.lt = function (value0, value1) { throw new $.Error.AbstractMethod; };
        Static.gt = function (value0, value1) { return (Static.lt(value1, value0)); };
        Static.add = function (value0, value1) { throw new $.Error.AbstractMethod; };
        Static.hof = {
            offset: (function (valueOffset) {
                return function (Range) {
                    return $.Class.override(Range.clone(), 'middleware')(function (middleware) { return function (value) {
                        return this[_.add](new $.Function(middleware).call(this, value), valueOffset);
                    }; });
                };
            })
        };
        Range.prototype.new = function (min, max) {
            return newRange(this, min, max);
        };
        Range.prototype.newRange = function (min, max) {
            var Static = this.Range.static;
            return this.new(min, max);
        };
        Range.prototype[_.lt] = function (value0, value1) {
            return Static.lt(value0, value1);
        };
        Range.prototype[_.gt] = function (value0, value1) {
            return Static.gt(value0, value1);
        };
        Range.prototype[_.add] = function (value0, value1) {
            return Static.add(value0, value1);
        };
        Range.prototype.middleware = function (value) { return value; };
        Range.prototype.lt = function (value) {
            var maxValue = this.max;
            return 0 ||
                !TG.Undefined().guard(maxValue) && (this[_.lt](maxValue, value));
        };
        Range.prototype.gt = function (value) {
            var minValue = this.min;
            return 0 ||
                !TG.Undefined().guard(minValue) && (this[_.gt](minValue, value));
        };
        Range.prototype.contain = function (value) {
            var minValue = this.min;
            var maxValue = this.max;
            return 0 ||
                (TG.Undefined().guard(minValue) || (this[_.lt](minValue, value))) &&
                    (TG.Undefined().guard(maxValue) || (this[_.gt](maxValue, value)));
        };
        Range.prototype.offset = function (value) {
            var _a = this, min = _a.min, max = _a.max;
            return this.newRange(TG.Undefined().guard(min) ? min : this[_.add](min, value), TG.Undefined().guard(max) ? max : this[_.add](max, value));
        };
        Range.prototype.setMin = function (min) {
            this.min = min;
            return this;
        };
        Range.prototype.setMax = function (max) {
            this.max = max;
            return this;
        };
        Range.prototype.toString = function () {
            return "[\"".concat(this.min, "\", \"").concat(this.max, "\"]");
        };
        return Range;
    });
});
exports.RangeMixin = RangeMixin;
var Range = (function () {
    var Range;
    Range = (function () {
        var Range;
        Range = (function () {
            return 0 ||
                $.applyL(RangeSuper())($.applyR(function (_) { return RangeMixin()(_); }))(function (_) { return _; });
        })();
        var cloneRange = function () { return RangeThunk(); };
        cloneRange = function () {
            var NextRange = RangeThunk();
            var callMethod = NextRange.prototype.Range;
            $.Class.clone(Range, NextRange);
            NextRange.prototype.Range = callMethod;
            return NextRange;
        };
        Range.static = Range.prototype.Range.static;
        Range.static.static = Range.static;
        Range.static.ES6 = Range;
        Range.static.clone = cloneRange;
        $.initializeProperties(Range.static, Range);
        return Range;
    });
    var RangeThunk = Range;
    Range.Super = (function () {
        return $.applyL(new $.Class(function (min, max) {
            this.ctorArgs = function () { return [min, max]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var RangeSuper = Range.Super;
    var Static = Range().static;
    $.initializeProperties(Static, Range, 'ES6', 'clone', 'is', 'hof', 'static');
    return Range;
})();
exports.Range = Range;
exports.default = Range;
var newRange = (function (thisArg, min, max) {
    return new (thisArg.constructor /* || Range<T0>()*/)(min, max);
});
