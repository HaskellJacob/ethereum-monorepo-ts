"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var primitive_1 = require("lib/primitive");
var array = new primitive_1.$Array([1, 3, 5]);
array.forEach(function (_) { return console.log(_); });
array.map(function (_) { return _ * 2; }).forEach(function (_) { return console.log(_); });
array.forEach(function (_) { return console.log(_); });
for (var i = 0, n = array.length; i ^ n; i++) {
    console.log({ value: array[i] });
    array[i] = 101;
}
array.forEach(function (_) { return console.log(_); });
