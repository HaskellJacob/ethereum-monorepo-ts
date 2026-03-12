"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var throttler = new lib_1.Throttler(1);
throttler.call(function (value) { return (lib_1.Promise.resolve(value)
    .then(function (value) { return console.log({ value: value }); })
    .then(function () { return lib_1.Promise.await(3e3).then(function () { return value; }); })); }, [33])
    .then(function (value0) { return console.log({ value0: value0 }); });
throttler.call(function (value) {
    var _this = this;
    return (lib_1.Promise.resolve(value)
        .then(function (value) { return console.log({ a: _this.a, value: value }); })
        .then(function () { return lib_1.Promise.await(3e3).then(function () { return lib_1.TP.Tuple(_this.a * value); }); }));
}, [33], { a: 10 })
    .then(function (value1) { return console.log({ value1: value1 }); });
