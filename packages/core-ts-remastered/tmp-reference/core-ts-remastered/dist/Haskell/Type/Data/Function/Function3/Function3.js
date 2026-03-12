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
exports.Function3Symbols = exports.Function3Mixin = exports.Function3 = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Function2_1 = require("lib/Haskell/Type/Data/Function/Function2");
var Function3Symbols = {
    Function3: Symbol('Function3 T0 T1 T2'),
};
exports.Function3Symbols = Function3Symbols;
var _ = Function3Symbols;
var _0 = Function2_1.Function2Symbols;
var Function3Mixin = function () { return new C.Mixin(function () {
    var Function3 = new C.Class(function () {
        this[_.Function3] = true;
    });
    Function3.prototype.Function3 = function (name) {
        return this[_[name]];
    };
    Function3.prototype.flip = function () {
        var _this = this;
        return this.newFunction3(function (b) { return function (a) { return (_this.unwrap()(a)(b)); }; });
    };
    Function3.prototype.reduce = function (arg) {
        return new ((0, Function2_1.Function2)())(this.apply(arg));
    };
    return Function3;
}); };
exports.Function3Mixin = Function3Mixin;
var Function3 = (function () {
    var Function3 = U.placeholder();
    var Function3Base = function () { return (function () {
        var Function3Base = (C.mix(Function2_1.Function2.Base())
            .with((0, Function2_1.Function2Mixin)())
            .Class());
        Function3Base.prototype[_.Function3] = true;
        Function3Base.prototype.newFunction3 = function (fn) { return new (Function3Alias())(fn); };
        return Function3Base;
    })(); };
    Function3 = function () { return (function () {
        var Function3 = (C.mix(Function3Base())
            .with(Function3Mixin())
            .Class());
        return Function3;
    })(); };
    var constAlias;
    constAlias = function () { return (new (Function3Alias())(function (a) { return function (b) { return a; }; })); };
    var flip;
    flip = function (a) { return a.flip(); };
    return P.Object.assign(Function3, {
        const: constAlias,
        flip: flip,
    });
})();
exports.Function3 = Function3;
var Function3Alias = Function3;
