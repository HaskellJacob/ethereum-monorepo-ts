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
exports.Function2Symbols = exports.Function2Mixin = exports.Function2 = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Function/Function2/TypeClass"));
var Function2Symbols = {
    Function2: Symbol('Function2 T0 T1'),
    fn: Symbol('Function2.prototype.fn'),
};
exports.Function2Symbols = Function2Symbols;
var _ = Function2Symbols;
var Function2Mixin = function () { return new C.Mixin(function () {
    var Function2 = new C.Class(function () {
        this[_.Function2] = true;
    });
    Function2.prototype.Function2 = function (name) {
        return this[_[name]];
    };
    Function2.prototype.unwrap = function () {
        return this.Function2('fn');
    };
    Function2.prototype.apply = function (arg) {
        return this.unwrap()(arg);
    };
    Function2.prototype.compose = function (rhs) {
        var _this = this;
        return this.newFunction2(function (_) { return (U.apply(_)(U.apply_(function (_) { return rhs.unwrap()(_); }))(U.apply_(function (_) { return _this.unwrap()(_); }))(function (_) { return _; })); });
    };
    Function2.prototype['(.)'] = function (rhs) {
        return this.compose(rhs);
    };
    return Function2;
}); };
exports.Function2Mixin = Function2Mixin;
var Function2 = (function () {
    var Function2 = U.placeholder();
    var Function2Base = function () { return (function () {
        var Function2Base = new C.Class(function (fn) {
            this[_.Function2] = true;
            this[_.fn] = fn;
        });
        Function2Base.prototype.newFunction2 = function (fn) { return new (Function2Alias())(fn); };
        return Function2Base;
    })(); };
    Function2 = function () { return (function () {
        var Function2 = (C.mix(Function2Base())
            .with(Function2Mixin())
            .Class());
        return Function2;
    })(); };
    var compose;
    compose = function (fBC) { return function (fAB) { return fBC.compose(fAB); }; };
    return P.Object.assign(Function2, {
        Base: Function2Base,
        compose: compose,
        TypeClass: TypeClass,
    });
})();
exports.Function2 = Function2;
var Function2Alias = Function2;
