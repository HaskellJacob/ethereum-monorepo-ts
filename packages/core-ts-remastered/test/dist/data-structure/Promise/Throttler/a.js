"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var Promise = lib_1.DS.Promise.clone();
var Throttler = lib_1.DS.Throttler.clone();
var throttler = new Throttler(1);
throttler.call(function (value) { return (Promise.resolve(value)
    .then(function (value) { return console.log({ value: value }); })
    .then(function () { return Promise.await(function (r) { return setTimeout(r, 3e3); }).then(function () { return value; }); })); }, [33])
    .then(function (value0) { return console.log({ value0: value0 }); });
throttler.call(function (value) {
    var _this = this;
    return (Promise.resolve(value)
        .then(function (value) { return console.log({ a: _this.a, value: value }); })
        .then(function () { return Promise.await(function (r) { return setTimeout(r, 3e3); }).then(function () { return [_this.a * value]; }); }));
}, [33], { a: 10 })
    .then(function (value1) { return console.log({ value1: value1 }); });
