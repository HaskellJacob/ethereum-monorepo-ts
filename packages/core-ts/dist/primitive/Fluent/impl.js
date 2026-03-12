"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$FluentSymbol = exports.$Fluent_1_Mixin = void 0;
var class_1 = require("lib/class");
var function_1 = require("lib/function");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var $FluentSymbol = {
    Fluent: Symbol('Fluent'),
};
exports.$FluentSymbol = $FluentSymbol;
var _ = $FluentSymbol;
var $Fluent_1_Mixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.Fluent] = true;
    }), function ($Fluent) {
        $Fluent.prototype.$Fluent = function (key) {
            return this[_[key]];
        };
        $Fluent.prototype.fluent = function (method) {
            var _this = this;
            return function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                return (new function_1.$Fn(method).apply(_this, args),
                    (0, common_1.$cast)(_this));
            };
        };
        $Fluent.prototype.bind = function (method) {
            var _this = this;
            return function () {
                var args = [];
                for (var _i = 0; _i < arguments.length; _i++) {
                    args[_i] = arguments[_i];
                }
                return (new function_1.$Fn(method).apply(_this, args));
            };
        };
        return $Fluent;
    });
});
exports.$Fluent_1_Mixin = $Fluent_1_Mixin;
