"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Class_1 = require("lib/Common/Class");
var Fn_1 = require("lib/Common/Fn");
var identifyInstance = (function () {
    var globalId = 0;
    var idsByInstance = new Map();
    return function (instance) {
        var id = idsByInstance.get(instance);
        if (typeof id !== 'undefined') {
            return id;
        }
        else {
            idsByInstance.set(instance, id = globalId++);
            return id;
        }
    };
})();
var A1 = new Class_1.Class(function (b) {
    console.log("instance ".concat(identifyInstance(this), " calls A1"));
    this.b = b;
});
A1.prototype.get_b = function () {
    return this.b;
};
var A2 = new Class_1.Class(function (c) {
    console.log("instance ".concat(identifyInstance(this), " calls A2"));
    this.c = c;
});
A2.prototype.get_c = function () {
    return this.c;
};
var A3 = Class_1.Class.extend(A1)(function (A1) { return (new Class_1.Class(function (b, d) {
    new Fn_1.Fn(A1).apply(this, [b]);
    console.log("instance ".concat(identifyInstance(this), " calls A3"));
    this.d = d;
})); });
A3.prototype.get_d = function () {
    return this.d;
};
var A4 = new Class_1.Class(function (e) {
    console.log("instance ".concat(identifyInstance(this), " calls A4"));
    this.e = e;
});
A4.prototype.get_e = function () {
    return this.e;
};
var A0 = Class_1.Class.extend(A1, A2)(function (A1, A2) { return (new Class_1.Class(function (a, b, c) {
    new Fn_1.Fn(A1).apply(this, [b]);
    new Fn_1.Fn(A2).apply(this, [c]);
    console.log("instance ".concat(identifyInstance(this), " calls A0"));
    this.a = a;
})); });
A0.prototype.get_a = function () {
    return this.a;
};
var a0 = new A0(1, 2, 3);
console.log({ a0: a0 });
console.log({
    a: a0.get_a(),
    b: a0.get_b(),
    c: a0.get_c(),
});
var A0_ = A0.extend(A3, A4)(function () { return [-1, 7]; }, function () { return [8]; });
var A1_ = A0_.extend(A1, A2)(function () { return [14]; }, function () { return [16]; });
var a0_ = new A0_(2, 4, 6);
console.log({ a0_: a0_ });
console.log({
    a: a0_.get_a(),
    b: a0_.get_b(),
    c: a0_.get_c(),
    d: a0_.get_d(),
    e: a0_.get_e(),
});
var a1_ = new A1_(2, 4, 6);
console.log({ a1_: a1_ });
console.log({
    a: a1_.get_a(),
    b: a1_.get_b(),
    c: a1_.get_c(),
    d: a1_.get_d(),
    e: a1_.get_e(),
});
//
var _ = (Class_1.Class.mixin(Class_1.Class.mixin(A1, A2)(A0), Class_1.Class.mixin(A1)(A3)))(A0_);
