"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Class_legacy_1 = require("lib/Common/Class.legacy");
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
var A1 = new Class_legacy_1.Class(function () {
    console.log("instance ".concat(identifyInstance(this), " calls A1"));
    this.b = 2;
});
A1.prototype.get_b = function () {
    return this.b;
};
var A2 = new Class_legacy_1.Class(function () {
    console.log("instance ".concat(identifyInstance(this), " calls A2"));
    this.c = 3;
});
A2.prototype.get_c = function () {
    return this.c;
};
var A3 = new Class_legacy_1.Class(function (d) {
    console.log("instance ".concat(identifyInstance(this), " calls A3"));
    this.d = d;
});
A3.prototype.get_d = function () {
    return this.d;
};
var A4 = new Class_legacy_1.Class(function (e) {
    console.log("instance ".concat(identifyInstance(this), " calls A4"));
    this.e = e;
});
A4.prototype.get_e = function () {
    return this.e;
};
var A0 = new Class_legacy_1.Class(function (a) {
    console.log("instance ".concat(identifyInstance(this), " calls A0"));
    new Fn_1.Fn(A1).apply(this, []);
    new Fn_1.Fn(A2).apply(this, []);
    this.a = a;
});
A0.prototype.get_a = function () {
    return this.a;
};
A0 = Class_legacy_1.Class.extend(A1, A2)(A0);
//let A0_ = A0.extend_0(A3, A4)([4], [5]);
var A0_ = A0.extend(A3, A4)(function () { return [4]; }, function () { return [5]; }).extend(A1, A2)(function () { return []; }, function () { return []; });
var A1_ = A0_.extend(A1, A2)(function () { return []; }, function () { return []; });
var a1 = new A0(1);
var a2 = new A0_(2);
a1.a = 11;
console.log({ a0: a1 });
console.log({
    a: a1.get_a(),
    b: a1.get_b(),
    c: a1.get_c(),
});
console.log({ a0_: a2 });
console.log({
    a: a2.get_a(),
    b: a2.get_b(),
    c: a2.get_c(),
    d: a2.get_d(),
    e: a2.get_e(),
});
