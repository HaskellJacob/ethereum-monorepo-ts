"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var TG = __importStar(require("lib/type-guard"));
var Range = /** @class */ (function () {
    function Range(min, max) {
        this.min = TG.Undefined().guard(min) ? min : this.middleware(min);
        this.max = TG.Undefined().guard(max) ? max : this.middleware(max);
    }
    Range.prototype.middleware = function (value) {
        return value;
    };
    Range.prototype.contain = function (value) {
        var minValue = this.min;
        var maxValue = this.max;
        return 0 ||
            (TG.Undefined().guard(minValue) || (this.lt(minValue, value))) &&
                (TG.Undefined().guard(maxValue) || (this.gt(maxValue, value)));
    };
    Range.prototype.offset = function (value) {
        var _a = this, min = _a.min, max = _a.max;
        return new Range(TG.Undefined().guard(min) ? min : this.add(min, value), TG.Undefined().guard(max) ? max : this.add(max, value));
    };
    Range.prototype.toString = function () {
        return "[\"".concat(this.min, "\", \"").concat(this.max, "\"]");
    };
    Range.prototype.lt = function (value0, value1) {
        return this.constructor.lt(value0, value1);
    };
    Range.prototype.gt = function (value0, value1) {
        return this.constructor.gt(value0, value1);
    };
    Range.prototype.add = function (value0, value1) {
        return this.constructor.add(value0, value1);
    };
    Range.lt = function (value0, value1) {
        throw new $.Error.AbstractMethod;
    };
    Range.gt = function (value0, value1) {
        return this.lt(value1, value0);
    };
    Range.add = function (value0, value1) {
        throw new $.Error.AbstractMethod;
    };
    Range.hof = {
        offset: $.create(function (valueOffset) { return function (Range0) {
            var Range1 = /** @class */ (function (_super) {
                __extends(Range1, _super);
                function Range1() {
                    return _super !== null && _super.apply(this, arguments) || this;
                }
                return Range1;
            }(Range0));
            $.applyL(Range1.prototype.middleware)(function (middleware) {
                Range1.prototype.middleware = function (value) {
                    return this.add(new $.Function(middleware).apply(this, [value]), valueOffset);
                };
            });
            return Range1;
        }; }),
    };
    return Range;
}());
exports.Range = Range;
exports.default = Range;
