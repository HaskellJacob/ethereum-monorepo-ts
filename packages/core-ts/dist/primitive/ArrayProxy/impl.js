"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$ArrayProxyMixin = exports.$ArrayProxy = void 0;
var impl_1 = require("lib/primitive/Array/impl");
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var impl_2 = require("lib/primitive/Fluent/impl");
var $ArrayProxy = (function () {
    return (0, common_1.$applyL)(impl_1.$Array.Super())((0, common_1.$applyR)(function (_) { return (0, impl_2.$Fluent_1_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return (0, impl_1.$ArrayMixin)()(_); }))((0, common_1.$applyR)(function (_) { return $ArrayProxyMixin()(_); }))(function (_) { return _; });
});
exports.$ArrayProxy = $ArrayProxy;
var $ArrayProxyMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        var instance;
        Object.defineProperty(this, 'length', {
            get: function () {
                return this.$Array('array').length;
            },
            set: function (length) {
                if (length < 0) {
                    length = 0;
                }
                return this.$Array('array').length = length;
            },
        });
        instance = new Proxy(this, {
            get: function (target, prop) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    return target.$Array('array')[index];
                }
                return target[prop];
            },
            set: function (target, prop, value) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    target.$Array('array')[index] = value;
                    return true;
                }
                target[prop] = value;
                return true;
            }
        });
        return instance;
    }), function ($ArrayProxy) {
        return $ArrayProxy;
    });
});
exports.$ArrayProxyMixin = $ArrayProxyMixin;
