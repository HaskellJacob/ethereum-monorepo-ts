"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Vector_1 = require("lib/data-structure/Vector");
var Vector0 = Vector_1.Vector.ES6;
Vector0 = Vector_1.Vector.hof.map(function (a) { return a * 10; })(Vector0);
var vector = new Vector0([1, 6, 9]); //.newVector([2, 4, 6]);
vector.forEach(function (value) {
    console.log({ value: value });
});
