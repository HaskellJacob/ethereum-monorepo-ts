"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassSymbols = exports.Class = void 0;
var U = __importStar(require("lib/Util"));
var Object_1 = require("lib/Primitive/Object");
var Fn_1 = require("lib/Common/Fn");
var ClassSymbols = {
    Class: Symbol('Class'),
    inherit: Symbol('inherit'),
};
exports.ClassSymbols = ClassSymbols;
var _ = ClassSymbols;
var Class = /** @class */ (function () {
    function Class(constructorFn, inherit) {
        if (inherit === void 0) { inherit = function (_) { return _; }; }
        var ClassSymbol = Symbol('Class');
        var instance;
        var instanceThunk;
        instanceThunk = function () { return (U.apply(U.create(function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var cachedInstance = this[ClassSymbol];
            if (cachedInstance === undefined) {
                cachedInstance = new Fn_1.Fn(constructorFn).apply(this, args);
                if (cachedInstance === undefined) {
                    cachedInstance = this[ClassSymbol] = this;
                }
            }
            return cachedInstance;
        }))(U.apply_(function (ThisClass) {
            ThisClass.prototype = {};
            ThisClass.prototype.constructor = ThisClass;
            ThisClass[_.inherit] = inherit;
            return ThisClass;
        }))(function (ThisClass) {
            ThisClass.extend = function () {
                var _this = this;
                var SuperClasses = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    SuperClasses[_i] = arguments[_i];
                }
                return function () {
                    var makeSuperArgs = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        makeSuperArgs[_i] = arguments[_i];
                    }
                    var NewClass = (Class.extend.apply(Class, SuperClasses)(function () {
                        var SuperClasses = [];
                        for (var _i = 0; _i < arguments.length; _i++) {
                            SuperClasses[_i] = arguments[_i];
                        }
                        return (Class.extend(_this.prototype.constructor)(function (ThisClass) { return (new Class(function () {
                            var _this = this;
                            var args = [];
                            for (var _i = 0; _i < arguments.length; _i++) {
                                args[_i] = arguments[_i];
                            }
                            SuperClasses.forEach(function (SuperClass, iSuperClass) {
                                var superArgs = makeSuperArgs[iSuperClass](args);
                                new Fn_1.Fn(SuperClass).apply(_this, superArgs);
                            });
                            new Fn_1.Fn(ThisClass).apply(this, args);
                        }, function (prototype) { return inherit(prototype); })); }));
                    }));
                    return NewClass;
                };
            };
            ThisClass.clone = instanceThunk;
            ThisClass.mutate = function (callback) {
                return (U.apply(this.clone())(function (thisClone) {
                    callback(thisClone);
                    thisClone.clone = U.apply(thisClone.clone)(function (clone) { return function () {
                        var nextClone = clone();
                        callback(nextClone);
                        nextClone.clone = thisClone.clone;
                        return nextClone;
                    }; });
                    return thisClone;
                }));
            };
            return ThisClass;
        })); };
        instance = instanceThunk();
        //instance.clone = instanceThunk;
        return instance;
    }
    Class.extend = (function () {
        var SuperClasses = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            SuperClasses[_i] = arguments[_i];
        }
        return function (makeClass) {
            var Class = makeClass.apply(void 0, SuperClasses);
            var updatePrototype = function (prototype) { return prototype; };
            var _loop_1 = function (i, n) {
                var SuperClass = SuperClasses[i];
                updatePrototype = U.apply(updatePrototype)(function (updatePrototype) { return function (prototype) { return updatePrototype(Object_1.Object.deepMerge({}, SuperClass.prototype, prototype)); }; });
            };
            for (var i = 0, n = SuperClasses.length; i ^ n; i++) {
                _loop_1(i, n);
            }
            Class.prototype = updatePrototype(Class.prototype);
            Class.prototype.constructor = Class;
            Class.clone = U.apply(Class.clone)(function (clone) { return function () {
                var ClassClone = clone();
                ClassClone.prototype = updatePrototype(ClassClone.prototype);
                ClassClone.prototype.constructor = ClassClone;
                ClassClone.clone = Class.clone;
                return ClassClone;
            }; });
            return Class;
        };
    });
    /** deprecated */
    Class.mixin = (function () {
        var SuperClasses = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            SuperClasses[_i] = arguments[_i];
        }
        return function (Class) {
            var updatePrototype = function (prototype) { return prototype; };
            var _loop_2 = function (i, n) {
                var SuperClass = SuperClasses[i];
                updatePrototype = U.apply(updatePrototype)(function (updatePrototype) { return function (prototype) { return updatePrototype(Object_1.Object.deepMerge({}, SuperClass[_.inherit](SuperClass.prototype), prototype)); }; });
            };
            for (var i = 0, n = SuperClasses.length; i ^ n; i++) {
                _loop_2(i, n);
            }
            Class.prototype = updatePrototype(Class.prototype);
            Class.prototype.constructor = Class;
            return Class;
        };
    });
    return Class;
}());
exports.Class = Class;
