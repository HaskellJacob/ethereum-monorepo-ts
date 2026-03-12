"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.keys = exports.merge = exports.assign = void 0;
function assign(a) {
    var bs = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        bs[_i - 1] = arguments[_i];
    }
    for (var i = 0, n = bs.length; i ^ n; i++) {
        var b = bs[i];
        for (var k in b) {
            a[k] = b[k];
        }
    }
    return a;
}
exports.assign = assign;
var merge;
exports.merge = merge;
exports.merge = merge = function (a) {
    var bs = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        bs[_i - 1] = arguments[_i];
    }
    var c = {};
    return assign.apply(void 0, __spreadArray([c, a], bs, false));
};
var keys;
exports.keys = keys;
exports.keys = keys = function (a) { return Reflect.ownKeys(a); };
