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
var D = __importStar(require("lib/DataStructure"));
var Test_1 = require("@packages/unit-test/Test");
/*
let vector = new (Vector<number>())([1, 2]);
console.log(vector);
console.log(vector.push_)
vector.push_(3, 5, 4);
vector.forEach(v => console.log({v}))
*/
new Test_1.Test()('Vector', function (_) {
    var vector0 = new D.VectorES6([1, 3, 5]);
    var vector1 = vector0.slice();
    _.log("vector0: ".concat(vector0));
    _.log("vector1: ".concat(vector1));
    _.assert(vector0.equal(vector1), "vector0 \"".concat(vector0, "\" and vector1 \"").concat(vector1, "\" are not equal."));
    _.test('vector0.push_(9, 11, 13)', function (_) {
        var num0 = vector0.fluent(vector0.push)(7).push_(9, 11, 13);
        _.assert(num0 == 3, "num0 is not equal to 3");
        _.guard(function () {
            _.log("vector0: ".concat(vector0));
            _.log("vector1: ".concat(vector1));
        });
        _.test('vector1.push_(7, 9)', function (_) {
            var num0 = vector1.push_(7, 9);
            _.assert(num0 == 2, "num0 is not equal to 2");
            _.log("vector0: ".concat(vector0));
            _.log("vector1: ".concat(vector1));
        });
    });
    var vector2 = vector0.map(function (_) { return _; });
    _.log("vector2: ".concat(vector2));
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.test('vector3 = vector2.splice(1, 1)', function (_) {
        var vector3 = vector2.splice(1, 1);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 5, 7, 9, 11, 13], "\"."));
        _.assert(vector3.equal(new D.VectorES6([3])), "vector3 should equal \"".concat([3], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(1, 1, -1, -3)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(1, 1, -1, -3);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, -1, -3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, -1, -3, 5, 7, 9, 11, 13], "\"."));
        _.assert(vector3.equal(new D.VectorES6([3])), "vector3 should equal \"".concat([3], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(1, 3, -11, -33)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(1, 3, -11, -33);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, -11, -33, 9, 11, 13])), "vector2 should equal \"".concat([1, -11, -33, 9, 11, 13], "\"."));
        _.assert(vector3.equal(new D.VectorES6([3, 5, 7])), "vector3 should equal \"".concat([3, 5, 7], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(0, 100)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(0, 100);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([])), "vector2 should equal \"".concat([], "\"."));
        _.assert(vector3.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector3 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(2, 100)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(2, 100);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 3])), "vector2 should equal \"".concat([1, 3], "\"."));
        _.assert(vector3.equal(new D.VectorES6([5, 7, 9, 11, 13])), "vector3 should equal \"".concat([5, 7, 9, 11, 13], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(2, 100, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(2, 100, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 3, 100, 101, 200, 202])), "vector2 should equal \"".concat([1, 3, 100, 101, 200, 202], "\"."));
        _.assert(vector3.equal(new D.VectorES6([5, 7, 9, 11, 13])), "vector3 should equal \"".concat([5, 7, 9, 11, 13], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(0, 0, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(0, 0, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([100, 101, 200, 202, 1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([100, 101, 200, 202, 1, 3, 5, 7, 9, 11, 13], "\"."));
        _.assert(vector3.equal(new D.VectorES6([])), "vector3 should equal \"".concat([], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(1, 0, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(1, 0, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 100, 101, 200, 202, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 100, 101, 200, 202, 3, 5, 7, 9, 11, 13], "\"."));
        _.assert(vector3.equal(new D.VectorES6([])), "vector3 should equal \"".concat([], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(6, 0, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(6, 0, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 100, 101, 200, 202, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 100, 101, 200, 202, 13], "\"."));
        _.assert(vector3.equal(new D.VectorES6([])), "vector3 should equal \"".concat([], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(6, 5, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(6, 5, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 100, 101, 200, 202])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 100, 101, 200, 202], "\"."));
        _.assert(vector3.equal(new D.VectorES6([13])), "vector3 should equal \"".concat([13], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(5, 5, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(5, 5, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 100, 101, 200, 202])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 100, 101, 200, 202], "\"."));
        _.assert(vector3.equal(new D.VectorES6([11, 13])), "vector3 should equal \"".concat([11, 13], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector3 = vector2.splice(100, 0, 100, 101, 200, 202)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        var vector3 = vector2.splice(100, 0, 100, 101, 200, 202);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.log("vector3: ".concat(vector3));
        _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13, 100, 101, 200, 202])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13, 100, 101, 200, 202], "\"."));
        _.assert(vector3.equal(new D.VectorES6([])), "vector3 should equal \"".concat([], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector2.reverse()', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        vector2.reverse();
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.assert(vector2.equal(new D.VectorES6([13, 11, 9, 7, 5, 3, 1])), "vector2 should equal \"".concat([13, 11, 9, 7, 5, 3, 1], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector2.shiftN(3)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        vector2.shiftN(3);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.assert(vector2.equal(new D.VectorES6([7, 9, 11, 13])), "vector2 should equal \"".concat([7, 9, 11, 13], "\"."));
    });
    vector2 = vector0.map(function (_) { return _; });
    _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7, 9, 11, 13])), "vector2 should equal \"".concat([1, 3, 5, 7, 9, 11, 13], "\"."));
    _.log("vector2: ".concat(vector2));
    _.test('vector2.shiftN(-3)', function (_) {
        var vector2 = vector0.map(function (_) { return _; });
        vector2.shiftN(-3);
        _.log("vector0: ".concat(vector0));
        _.log("vector1: ".concat(vector1));
        _.log("vector2: ".concat(vector2));
        _.assert(vector2.equal(new D.VectorES6([1, 3, 5, 7])), "vector2 should equal \"".concat([1, 3, 5, 7], "\"."));
    });
});
