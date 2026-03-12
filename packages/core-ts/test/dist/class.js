"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var A = new lib_1.$Class(function (a) {
    console.log('A');
    this.a = a;
});
A.prototype.queryA = function () {
    return this.a;
};
var B = lib_1.$Class.extend(A)(new lib_1.$Class(function (a, b) {
    console.log('B');
    this.b = b;
}))(function (_a) {
    var a = _a[0];
    return [a];
});
B.prototype.queryB = function () {
    return this.b;
};
var C = lib_1.$Class.extend(A)(new lib_1.$Class(function (a, c) {
    console.log('C');
    this.c = c;
}))(function (_a) {
    var a = _a[0];
    return [a];
});
C.prototype.queryC = function () {
    return this.c;
};
var D = lib_1.$Class.extend(B, C)(new lib_1.$Class(function (a, b, c) {
    console.log('D');
}))(function (_a) {
    var a = _a[0], b = _a[1], c = _a[2];
    return [a, b];
}, function (_a) {
    var a = _a[0], b = _a[1], c = _a[2];
    return [a, c];
});
D.prototype.queryA = lib_1.$Class.override(D.prototype.queryA)(function ($super) { return (function () {
    return new lib_1.$Fn($super).call(this) * 5;
}); });
var d = new D(1, 'a', [123]);
console.log(d);
console.log(d.queryA());
console.log(d.queryB());
console.log(d.queryC());
