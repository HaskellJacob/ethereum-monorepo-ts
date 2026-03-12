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
exports.Mixin = void 0;
var $ = __importStar(require("lib/$1"));
var MixinInternalKeys = {
    TMixinInstance: Symbol(),
    TSuperInstance: Symbol(),
};
var _ = MixinInternalKeys;
var Mixin = /** @class */ (function () {
    function Mixin(mixinClass, enhance) {
        if (enhance === void 0) { enhance = function (_) { return _; }; }
        var f = (function (superClass) {
            var subClass = $.Class.mixin(enhance(mixinClass))(superClass);
            return subClass;
        });
        return 0 ||
            $.T.Object.assign(f, $.create({
                Class: enhance(mixinClass),
            }));
    }
    Mixin.identity = (function () {
        return new Mixin(new $.Class(function () { }));
    });
    Mixin.compose = $.placeholder(function (Mixin1) {
        return function (Mixin0) {
            return new Mixin(new $.Class(function () { }), function (Class) { return Mixin1(Mixin0(Class)); });
        };
    });
    return Mixin;
}());
exports.Mixin = Mixin;
exports.default = Mixin;
