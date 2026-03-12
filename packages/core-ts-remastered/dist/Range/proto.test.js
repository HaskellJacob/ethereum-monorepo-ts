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
Object.defineProperty(exports, "__esModule", { value: true });
var proto_1 = require("lib/Range/proto");
var Range0 = /** @class */ (function (_super) {
    __extends(Range0, _super);
    function Range0() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Range0;
}(proto_1.Range));
Range0.lt = function (value0, value1) {
    return value0 < value1;
};
Range0.add = function (value0, value1) {
    return value0 + value1;
};
var Range1 = Range0.hof.offset(-1)(Range0);
var Range2 = /** @class */ (function (_super) {
    __extends(Range2, _super);
    function Range2() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Range2;
}(Range1));
var Range3 = Range2.hof.offset(-1)(Range2);
var range0, range1, range2;
range0 = new Range0(3, 10);
range1 = new Range2(3, 10);
range2 = new Range3(3, 10);
console.log({
    'range0.contain(3)': range0.contain(3),
    'range0.contain(3.01)': range0.contain(3.01),
    'range0.contain(9.99)': range0.contain(9.99),
    'range0.contain(10)': range0.contain(10),
    'range0.contain(10.01)': range0.contain(10.01),
    'range1.contain(2)': range1.contain(2),
    'range1.contain(2.01)': range1.contain(2.01),
    'range1.contain(8.99)': range1.contain(8.99),
    'range1.contain(9)': range1.contain(9),
    'range1.contain(9.01)': range1.contain(9.01),
    'range2.contain(1)': range2.contain(1),
    'range2.contain(1.01)': range2.contain(1.01),
    'range2.contain(7.99)': range2.contain(7.99),
    'range2.contain(8)': range2.contain(8),
    'range2.contain(8.01)': range2.contain(8.01),
});
