"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepCopy = exports.shallowCopy = void 0;
var Common_1 = require("lib/Util/Common");
var Trampoline_1 = require("lib/Util/Trampoline");
var shallowCopy;
exports.shallowCopy = shallowCopy;
exports.shallowCopy = shallowCopy = (0, Common_1.define)(function (f) { return function (target, source, shallowCopy) {
    if (shallowCopy === void 0) { shallowCopy = f(); }
    var merged = target;
    for (var key in source) {
        merged[key] = source[key];
    }
    return merged;
}; });
var deepCopy;
exports.deepCopy = deepCopy;
exports.deepCopy = deepCopy = (0, Common_1.define)(function (f) { return function (target, source) {
    var deepCopy;
    deepCopy = (0, Common_1.define)(function (f) { return function (target, source, deepCopy) {
        if (deepCopy === void 0) { deepCopy = f(); }
        if (Array.isArray(source)) {
            return source.slice();
        }
        if (typeof source === 'object') {
            for (var key in source) {
                if (!(key in target)) {
                    target[key] = {};
                }
                target[key] = deepCopy(target[key], source[key]);
            }
            return target;
        }
        return source;
    }; });
    deepCopy = function (target, source) {
        var deepCopy;
        deepCopy = (0, Trampoline_1.trampoline_)(function (deepCopy, target, source, cont) {
            if (cont === void 0) { cont = function (target) { return target; }; }
            if (Array.isArray(source)) {
                return cont(source.slice());
            }
            if (typeof source === 'object') {
                var makeCont = void 0;
                makeCont = function (cont) { return cont; };
                var _loop_1 = function (key) {
                    if (!(key in target)) {
                        target[key] = {};
                    }
                    makeCont = (0, Common_1.apply)(makeCont)(function (makeCont) { return function (cont) { return makeCont(function (target) { return (deepCopy(target[key], source[key], function (value) {
                        target[key] = value;
                        return cont(target);
                    })); }); }; });
                };
                for (var key in source) {
                    _loop_1(key);
                }
                return makeCont(cont)(target);
            }
            return cont(source);
        });
        return deepCopy(target, source);
    };
    return deepCopy(target, source);
}; });
