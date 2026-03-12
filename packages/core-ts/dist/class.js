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
exports.$ES6Class = exports.$Class = void 0;
var common_1 = require("lib/common");
var function_1 = require("lib/function");
var TP = __importStar(require("lib/type-primitive"));
var $InterfaceSymbols = {
    Interface: Symbol('$Interface.Interface'),
};
var $ClassSymbols = {
    Class: Symbol('$Class.Class'),
    ctr: Symbol('$Class.ctr'),
    id: Symbol('$Class.id'),
};
var _ = $ClassSymbols;
var $Class = /** @class */ (function () {
    function $Class(ctr) {
        var $class;
        var $classThunk;
        $classThunk = function () {
            var $class = ((0, common_1.$applyL)((0, common_1.$create)(function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                if (!$class.$isCalled(this)) {
                    $class.$call(this);
                    var ret = new function_1.$Fn(ctr).apply(this, args);
                    if (ret) {
                        //if (typeof ret === 'object' || typeof ret === 'function') {
                        return ret;
                    }
                }
                ;
            }))((0, common_1.$applyR)(function ($class) {
                $class.prototype = {
                    constructor: $class,
                };
                $class[_.Class] = true;
                $class[_.ctr] = ctr;
                $class[_.id] = Symbol();
                $class.$call = function (thisArg) {
                    var id = this[_.id];
                    thisArg[id] = true;
                };
                $class.$isCalled = function (thisArg) {
                    var id = this[_.id];
                    return !!thisArg[id];
                };
                $class.$Class = function (key) {
                    return this[_[key]];
                };
                return $class;
            }))(function ($class) { return $class; }));
            return $class;
        };
        return $class = $classThunk();
    }
    $Class.extend = (function () {
        var $superClasses = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            $superClasses[_i] = arguments[_i];
        }
        return function ($class) {
            return function () {
                var ctrArgs = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    ctrArgs[_i] = arguments[_i];
                }
                if ($superClasses.length ^ ctrArgs.length) {
                    throw new Error("$superClasses.length ^ ctrArgs.length");
                }
                var ctr;
                ctr = function () {
                    var _this = this;
                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments[_i];
                    }
                    $superClasses.forEach(function ($superClass, i) {
                        new function_1.$Fn($superClass).apply(_this, ctrArgs[i](args));
                    });
                    var ret = new function_1.$Fn($class).apply(this, args);
                    if (ret) {
                        return (0, common_1.$cast)(ret);
                    }
                };
                var $subClass = new $Class(ctr);
                $superClasses.forEach(function ($superClass) {
                    TP.Object.deepMerge($subClass.prototype, $superClass.prototype);
                });
                TP.Object.deepMerge($subClass.prototype, $class.prototype);
                $subClass.prototype.constructor = $subClass;
                return $subClass;
            };
        };
    });
    $Class.override = (function (fn) { return function (define) { return ((0, common_1.$applyL)(fn)(define)); }; });
    $Class.mixin = (function ($superClass) {
        return function ($class) {
            var $newClass = new $Class(function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                new function_1.$Fn($superClass).apply(this, args);
                var ret = new function_1.$Fn($class).call(this);
                if (ret) {
                    return ret;
                }
            });
            TP.Object.deepMerge($newClass.prototype, $superClass.prototype);
            TP.Object.deepMerge($newClass.prototype, $class.prototype);
            $newClass.prototype.constructor = $newClass;
            return $newClass;
        };
    });
    return $Class;
}());
exports.$Class = $Class;
var $ES6Class;
exports.$ES6Class = $ES6Class = function () { return function ($class, $static) { return (TP.Object.assign((0, common_1.$cast)($class), $static)); }; };
