"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var impl_1 = require("lib/Range/impl");
var Range0 = (0, impl_1.Range)();
Range0.prototype.Range.static.lt = function (value0, value1) {
    return value0 < value1;
};
Range0.static.add = function (value0, value1) {
    return value0 + value1;
};
var Range1 = Range0.hof.offset(-1)(Range0);
var Range2 = Range1.clone();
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
