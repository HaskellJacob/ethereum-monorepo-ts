"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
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
exports.Class = void 0;
var $ = __importStar(require("lib/$0"));
var ClassInternalKeys = {
    Class: Symbol(),
    ctor: Symbol(),
    id: Symbol(),
    superClasses: Symbol(),
};
var _ = ClassInternalKeys;
var Class = /** @class */ (function () {
    function Class(ctor) {
        var thisClassThunk;
        thisClassThunk = function () {
            var thisClass;
            thisClass = ($.applyL(ctor)($.applyR(function (ctor) { return $.create(function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                if (!thisClass.isInvoked(this)) {
                    thisClass.invoke(this);
                    var ret = new $.Function(ctor).apply(this, args);
                    if (ret) {
                        //if (typeof ret === 'object' || typeof ret === 'function') {
                        return ret;
                    }
                }
            }); }))($.applyR(function (ctor) { return ctor; }))($.applyR(function (thisClass) {
                thisClass.prototype = {
                    constructor: thisClass,
                };
                thisClass[_.Class] = true;
                thisClass[_.ctor] = ctor;
                thisClass[_.id] = Symbol();
                thisClass[_.superClasses] = [];
                thisClass.invoke = function (thisArg) {
                    var id = this[_.id];
                    thisArg[id] = true;
                };
                thisClass.isInvoked = function (thisArg) {
                    var id = this[_.id];
                    return !!thisArg[id];
                };
                thisClass.Class = function (key) {
                    return this[_[key]];
                };
                thisClass.clone = function () {
                    var other = thisClassThunk();
                    var constructor = other.prototype.constructor;
                    $.T.Object.assign(other.prototype, this.prototype);
                    other.prototype.constructor = constructor;
                    return other;
                };
                return thisClass;
            }))(function (_) { return _; }));
            return thisClass;
        };
        return thisClassThunk();
    }
    Class.extend = (function () {
        var superClasses = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            superClasses[_i] = arguments[_i];
        }
        return function (ctor) {
            return function () {
                var _a;
                var ctorArgs = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    ctorArgs[_i] = arguments[_i];
                }
                if (superClasses.length != ctorArgs.length)
                    throw new Error();
                var nextCtor;
                nextCtor = function () {
                    var _this = this;
                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments[_i];
                    }
                    superClasses.forEach(function (superClass, i) {
                        new $.Function(superClass).apply(_this, ctorArgs[i](args));
                    });
                    var ret = new $.Function(ctor).apply(this, args);
                    if (ret) {
                        return ret;
                    }
                };
                var subClass = new Class(nextCtor);
                superClasses.forEach(function (superClass) {
                    $.T.Object.assign(subClass.prototype, superClass.prototype);
                });
                //$.T.Object.assign(subClass.prototype, ctor.prototype);
                subClass.prototype.constructor = subClass;
                (_a = subClass[_.superClasses]).push.apply(_a, superClasses);
                return subClass;
            };
        };
    });
    Class.override = (function (aClass, key) {
        return function (transform) {
            return $.applyL(aClass)(function (aClass) {
                aClass.prototype[key] = transform(aClass.prototype[key]);
                return aClass;
            });
        };
    });
    Class.clone = (function (From, To) {
        var constructor = To.prototype.constructor;
        $.T.Object.assign(To.prototype, From.prototype);
        To.prototype.constructor = constructor;
    });
    Class.mixin = (function () {
        var mixinClasses = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            mixinClasses[_i] = arguments[_i];
        }
        return function (superClass) {
            var subClass = new Class(function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                var ret = new $.Function(superClass).apply(this, args);
                if (ret) {
                    return ret;
                }
                for (var i = 0, n = mixinClasses.length; i ^ n; i++) {
                    var mixinClass = mixinClasses[i];
                    ret = new $.Function(mixinClass).apply(this, []);
                    if (ret)
                        break;
                }
                if (ret)
                    return ret;
                /*mixinClasses.forEach(mixinClass => {
                  new $.Function(mixinClass).apply(this, []);
                });*/
            });
            $.T.Object.assign(subClass.prototype, superClass.prototype);
            mixinClasses.forEach(function (mixinClass) {
                $.T.Object.assign(subClass.prototype, mixinClass.prototype);
            });
            subClass.prototype.constructor = subClass;
            return subClass;
        };
    });
    /* example
     static toLowerCase = $.Class.es6ify_transformer(StringKind)(StringES5.toLowerCase());
     */
    Class.es6ify_transformer = (function () {
        var ClassES6s = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            ClassES6s[_i] = arguments[_i];
        }
        return function (transformer) {
            return function (Class) {
                return $.placeholder(transformer)(Class);
            };
        };
    });
    return Class;
}());
exports.Class = Class;
exports.default = Class;
