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
exports.FluentSymbols = exports.FluentMixin = exports.Fluent = void 0;
var P = __importStar(require("lib/Primitive"));
var C = __importStar(require("lib/Common"));
var FluentSymbols = {
    Fluent: Symbol('Fluent'),
    echoName: Symbol('name'),
};
exports.FluentSymbols = FluentSymbols;
var _ = FluentSymbols;
var FluentMixin = new C.Mixin(function (SuperClass, enhanceThis) {
    var Fluent = new C.Class(function () {
        this[_.Fluent] = true;
    });
    Fluent.prototype[_.echoName] = function () {
        console.log('Fluent');
    };
    Fluent.prototype.Fluent = function (name) {
        return this[_[name]];
    };
    Fluent.prototype.fluent = function (method) {
        var _this = this;
        return function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            new C.Fn(method).apply(_this, args);
            return _this;
        };
    };
    Fluent.prototype.bind = function (method) {
        var _this = this;
        return function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            return (new C.Fn(method).apply(_this, args));
        };
    };
    return Fluent;
});
exports.FluentMixin = FluentMixin;
var FluentBase = new C.Class(function () { });
FluentBase.prototype.newFluent = function () { return (new Fluent); };
var Fluent = (function () {
    var Fluent = (C.mix(FluentBase)
        .with(FluentMixin)
        .Class());
    var isCanonical;
    isCanonical = function (target) { return (target !== undefined && target !== null && !!target[_.Fluent]); };
    return P.Object.assign(Fluent, {
        isCanonical: isCanonical,
    });
})();
exports.Fluent = Fluent;
