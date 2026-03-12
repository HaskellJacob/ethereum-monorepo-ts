"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var Task = lib_1.DS.Task.clone().ES6;
f0();
function f0() {
    new Task(function (resolve, reject) {
        setTimeout(function () { return resolve(3); }, 1e3);
    })
        .map(function (value) { return [value * 2]; })
        .fork(function (value) { return console.log({ value0: value }); }, function (value) { return console.error(value); })
        .flatMap(function (value0) { return (new Task(function (resolve, reject) {
        setTimeout(function () { return resolve(4); }, 1e3);
        //reject(2);
    })
        .map(function (value1) { return "".concat(value0[0] * value1); })); })
        .fork(function (value) { return console.log({ value1: value }); }, function (value) { return console.error(value); })
        .flatMap(function (value1) { return (new Task(function (resolve, reject) {
        resolve(new Task(function (resolve, reject) {
            setTimeout(function () { return resolve(6); }, 3e3);
        }));
    })
        .map(function (value2) {
        if (value2 != 6) {
            throw 4;
        }
        return parseInt(value1) + value2;
    })); })
        .fork(function (value) { return console.log({ value2: value }); }, function (value) { return console.error(value); });
}
function f1() {
    var task = new Task(function (resolve, reject) {
        setTimeout(function () { return resolve(3); }, 1e3);
    })
        .map(function (value) { return [value * 2]; });
    task
        .fork(function (value) { return console.log({ value1: value }); }, function (value) { return console.error(value); })
        .fork(function (value) { return console.log({ value0: value }); }, function (value) { return console.error(value); });
}
