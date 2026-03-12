"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assign = void 0;
var keys_1 = require("@jacob-haskell-curry/core/type-plus/Object/keys");
function assign(a) {
    var bs = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        bs[_i - 1] = arguments[_i];
    }
    var _loop_1 = function (i, n) {
        var b = bs[i];
        (0, keys_1.keys)(b).forEach(function (k) {
            a[k] = b[k];
        });
    };
    for (var i = 0, n = bs.length; i ^ n; i++) {
        _loop_1(i, n);
    }
    return a;
}
exports.assign = assign;
exports.default = assign;
