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
exports.Test = void 0;
var dist_1 = require("../../core-ts/dist");
var Test = ((function () {
    var getIdPath = function (test) {
        var pointer = test;
        var idPath = [];
        while (pointer) {
            idPath.push(pointer.id);
            pointer = pointer.parent;
        }
        return idPath.reverse();
    };
    var Test = new dist_1.$Class(function (conf, sentinel) {
        if (conf === void 0) { conf = {}; }
        var _a = conf.indentation, indentation = _a === void 0 ? 2 : _a, _b = conf.log, _log = _b === void 0 ? console.log : _b;
        var instance;
        instance = Object.assign((function (description, callback) {
            var descriptions;
            if (instance.descriptions) {
                descriptions = __spreadArray(__spreadArray([], instance.descriptions, true), [description], false);
            }
            else {
                descriptions = [description];
            }
            var nextInstance = new Test(conf, instance.sentinel);
            nextInstance.descriptions = descriptions;
            nextInstance.indentation = instance.indentation + indentation;
            //nextInstance.id = instance.id + 1;
            if (!instance.isRoot()) {
                nextInstance.parent = instance;
            }
            var log = function (msg) {
                var strIndentation = Array.apply(void 0, Array(instance.indentation)).reduce(function (acc) { return "".concat(acc, " "); }, '');
                _log("".concat(strIndentation).concat(msg));
            };
            var logNext = function (msg) {
                var strIndentation = Array.apply(void 0, Array(nextInstance.indentation)).reduce(function (acc) { return "".concat(acc, " "); }, '');
                _log("".concat(strIndentation).concat(msg));
            };
            log("BEGIN test[".concat(nextInstance.id, "] \"").concat(description, "\""));
            logNext("[".concat(getIdPath(nextInstance).join('=>'), "]"));
            logNext("[".concat(descriptions.join('=>'), "]"));
            var hooks = {
                test: nextInstance,
                assert: function (expression, errorMsg) {
                    if (expression) {
                    }
                    else {
                        logNext("ERROR test[".concat(nextInstance.id, "] \"").concat(description, "\""));
                        logNext(errorMsg);
                        throw new Error();
                    }
                },
                log: logNext,
                guard: function (callback) {
                    var args = [];
                    for (var _i = 1; _i < arguments.length; _i++) {
                        args[_i - 1] = arguments[_i];
                    }
                    try {
                        callback.apply(void 0, args);
                    }
                    catch (err) {
                        var error = err instanceof Error ? err : new Error('An unexpected error occurs.');
                        logNext("ERROR test[".concat(nextInstance.id, "] \"").concat(description, "\""));
                        logNext(error.message);
                        throw new Error();
                    }
                },
            };
            callback(hooks);
            log("END test[".concat(nextInstance.id, "] \"").concat(description, "\""));
        }), {
            descriptions: [],
            indentation: 0,
            id: 0,
            parent: null,
            sentinel: (0, dist_1.$placeholder)(),
            isRoot: this.isRoot,
        });
        instance.sentinel = sentinel || instance;
        instance.id = instance.sentinel.id++;
        return instance;
    });
    Test.prototype.isRoot = function () {
        return this.sentinel === this;
    };
    return Test;
})());
exports.Test = Test;
