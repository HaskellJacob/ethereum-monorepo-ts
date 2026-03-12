"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Array_1 = require("lib/data-structure/Array");
var memoryUsage = function () {
    var _usage = process.memoryUsage();
    var usage = {
        heapTotal: (_usage.heapTotal >>> 20),
        heapUsed: (_usage.heapUsed >>> 20),
    };
    return usage;
};
var fn = (function (fns) {
    return 0 ||
        (function (tag) { return fns[tag](); });
})({
    custom: function () {
        var array = new Array_1.Array.ES6([]);
        for (var i = 0; i ^ 1e4; i++) {
            array.push(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);
            console.log({
                size: array.length,
                usage: memoryUsage(),
            });
        }
    },
    native: function () {
        var array = [];
        for (var i = 0; i ^ 1e4; i++) {
            array.push(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);
            console.log({
                size: array.length,
                usage: memoryUsage(),
            });
        }
    },
});
fn('native');
