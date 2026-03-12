"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
var lib_1 = require("lib");
var logger;
exports.logger = logger;
exports.logger = logger = (function (print) {
    if (print === void 0) { print = function () {
        var values = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            values[_i] = arguments[_i];
        }
        return values.forEach(function (value) { return console.log(JSON.stringify(value, null, 2)); });
    }; }
    return function (store) {
        store = __assign({}, store);
        store.commit = (0, lib_1.$applyL)(store.commit)(function (commit) { return (function (keyPath, transaction, payload) {
            var diffs = commit(keyPath, transaction, payload);
            var msg = keyPath.length ? keyPath.join('.') + ' [' : '[';
            msg += transaction.name + ']';
            if (transaction.length)
                print(msg + ':', payload, diffs);
            else
                print(msg, diffs);
            return diffs;
        }); });
        return store;
    };
});
exports.default = logger();
