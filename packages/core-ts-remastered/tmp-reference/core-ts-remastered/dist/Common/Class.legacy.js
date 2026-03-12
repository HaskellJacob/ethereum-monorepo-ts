"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Class = void 0;
var Deep_1 = require("lib/Util/Deep");
var Common_1 = require("lib/Util/Common");
var Fn_1 = require("lib/Common/Fn");
var Class = /** @class */ (function () {
    function Class(constructor, inherit) {
        if (inherit === void 0) { inherit = function (_) { return _; }; }
        var classId = Symbol('Class');
        return ((0, Common_1.apply)((0, Common_1.create)(function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var cachedInstance = this[classId];
            if (typeof cachedInstance === 'undefined') {
                cachedInstance = constructor.apply(this, args);
                if (typeof cachedInstance === 'undefined') {
                    cachedInstance = this[classId] = this;
                }
            }
            return cachedInstance;
        }))((0, Common_1.apply_)(function (constructor) {
            constructor.prototype = {};
            constructor.prototype.constructor = constructor;
            constructor.inherit = inherit;
            constructor.shallowInherit = inherit;
            return constructor;
        }))((0, Common_1.apply_)(function (constructor) { return constructor; }))(function (thisClass) {
            thisClass.extend_0 = function () {
                var _this = this;
                var SuperClasses = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    SuperClasses[_i] = arguments[_i];
                }
                return function () {
                    var superArgs = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        superArgs[_i] = arguments[_i];
                    }
                    var newClass = new Class(function () {
                        var _this = this;
                        var args = [];
                        for (var _i = 0; _i < arguments.length; _i++) {
                            args[_i] = arguments[_i];
                        }
                        superArgs.forEach(function (args, i) {
                            new Fn_1.Fn(SuperClasses[i]).apply(_this, args);
                        });
                        constructor.apply(this, args);
                    }, function (prototype) { return inherit(prototype); });
                    newClass = Class.extend(_this.prototype.constructor)(newClass);
                    newClass = Class.extend.apply(Class, SuperClasses)(newClass);
                    return newClass;
                };
            };
            thisClass.extend_1 = function () {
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
                    var newClass = new Class(function () {
                        var _this = this;
                        var args = [];
                        for (var _i = 0; _i < arguments.length; _i++) {
                            args[_i] = arguments[_i];
                        }
                        SuperClasses.forEach(function (SuperClass, i) {
                            var f = makeSuperArgs[i];
                            var superArgs = f(args);
                            new Fn_1.Fn(SuperClass).apply(_this, superArgs);
                        });
                        constructor.apply(this, args);
                    }, function (prototype) { return inherit(prototype); });
                    newClass = Class.extend(_this.prototype.constructor)(newClass);
                    newClass = Class.extend.apply(Class, SuperClasses)(newClass);
                    return newClass;
                };
            };
            thisClass.extend_2 = thisClass.extend_1;
            thisClass.extend = thisClass.extend_2;
            return thisClass;
        }));
    }
    Class.extend = function () {
        var SuperClasses = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            SuperClasses[_i] = arguments[_i];
        }
        return function (Class) {
            var updatePrototype = function (_) { return _; };
            SuperClasses.forEach(function (SuperClass) {
                updatePrototype = (0, Common_1.apply)(updatePrototype)(function (updatePrototype) { return function (prototype) { return updatePrototype((0, Deep_1.deepCopy)((0, Deep_1.deepCopy)({}, SuperClass.inherit(SuperClass.prototype)), prototype)); }; });
                Class.inherit = (0, Common_1.apply)(Class.inherit)(function (inherit) { return function (prototype) { return (0, Deep_1.deepCopy)((0, Deep_1.deepCopy)({}, SuperClass.inherit(prototype)), inherit(prototype)); }; });
            });
            Class.prototype = updatePrototype(Class.prototype);
            Class.prototype.constructor = Class;
            return Class;
        };
    };
    return Class;
}());
exports.Class = Class;
