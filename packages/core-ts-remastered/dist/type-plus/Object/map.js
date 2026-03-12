"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.map = void 0;
var map;
exports.map = map =
    function (obj) {
        return function (f) {
            var newObj = {};
            for (var k in obj) {
                newObj[k] = f(obj[k], k);
            }
            return newObj;
        };
    };
exports.default = map;
