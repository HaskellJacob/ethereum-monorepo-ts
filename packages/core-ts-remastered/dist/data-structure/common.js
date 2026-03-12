"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.callMethod = void 0;
var callMethod;
exports.callMethod = callMethod = (function (Class, _) {
    return function (tag) {
        var _this = this;
        if (typeof tag === 'undefined') {
            return function (key) {
                var method = Class.prototype[key];
                if (typeof method === 'function')
                    return method.bind(_this);
                throw new Error;
            };
        }
        else if (tag === '_' || tag === '_dynamic') {
            return function (key) {
                var value = _this[_[key]];
                if (typeof value === 'function')
                    return value.bind(_this);
                return value;
            };
        }
        else if (tag === '_static') {
            return function (key) {
                var value = Class.prototype[_[key]];
                if (typeof value === 'function')
                    return value.bind(_this);
                return value;
            };
        }
        throw new Error;
    };
});
