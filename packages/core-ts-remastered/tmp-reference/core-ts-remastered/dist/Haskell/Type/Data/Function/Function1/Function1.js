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
exports.Function1Symbols = exports.Function1Mixin = exports.Function1 = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Function2_1 = require("lib/Haskell/Type/Data/Function/Function2");
var Function1Symbols = {
    Function1: Symbol('Function1 T0'),
};
exports.Function1Symbols = Function1Symbols;
var _ = Function1Symbols;
var _0 = Function2_1.Function2Symbols;
var Function1Mixin = function () { return new C.Mixin(function () {
    var Function1 = new C.Class(function () {
        this[_.Function1] = true;
    });
    Function1.prototype.Function1 = function (name) {
        return this[_[name]];
    };
    return Function1;
}); };
exports.Function1Mixin = Function1Mixin;
var Function1 = (function () {
    var Function1 = U.placeholder();
    var Function1Base = function () { return (function () {
        var Function1Base = (C.mix(Function2_1.Function2.Base())
            .with((0, Function2_1.Function2Mixin)())
            .Class());
        Function1Base.prototype[_.Function1] = true;
        Function1Base.prototype.newFunction1 = function (fn) { return new (Function1Alias())(fn); };
        return Function1Base;
    })(); };
    Function1 = function () { return (function () {
        var Function1 = (C.mix(Function1Base())
            .with(Function1Mixin())
            .Class());
        return Function1;
    })(); };
    var id;
    id = function () { return new (Function1Alias())(function (_) { return _; }); };
    return P.Object.assign(Function1, {
        id: id,
    });
})();
exports.Function1 = Function1;
var Function1Alias = Function1;
