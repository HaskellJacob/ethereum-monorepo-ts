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
exports.EndoSymbols = exports.EndoMixin = exports.Endo = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Monoid/Endo/TypeClass"));
var EndoSymbols = {
    Endo: Symbol('Endo T0'),
    fn: Symbol('Endo.prototype.fn'),
};
exports.EndoSymbols = EndoSymbols;
var _ = EndoSymbols;
var EndoMixin = function () { return new C.Mixin(function () {
    var Endo = new C.Class(function () {
        this[_.Endo] = true;
    });
    Endo.prototype.Endo = function (name) {
        return this[_[name]];
    };
    Endo.prototype.unwrap = function () {
        return this.Endo('fn');
    };
    Endo.prototype.apply = function () {
        return this.Endo('fn');
    };
    return Endo;
}); };
exports.EndoMixin = EndoMixin;
var Endo = (function () {
    var Endo = U.placeholder();
    var EndoBase = function () { return (function () {
        var EndoBase = new C.Class(function (fn) {
            if (fn === void 0) { fn = function (_) { return _; }; }
            this[_.Endo] = true;
            this[_.fn] = fn;
        });
        EndoBase.prototype.newEndo = function (fn) {
            if (fn === void 0) { fn = function (_) { return _; }; }
            return new (EndoAlias())(fn);
        };
        return EndoBase;
    })(); };
    Endo = function () { return (function () {
        var Endo = (C.mix(EndoBase())
            .with(EndoMixin())
            .Class());
        return Endo;
    })(); };
    var apply;
    apply = function (endo) { return endo.apply(); };
    var run;
    run = function (_) { return function (endo) { return apply(endo)(_); }; };
    return P.Object.assign(Endo, {
        apply: apply,
        run: run,
        TypeClass: TypeClass,
    });
})();
exports.Endo = Endo;
var EndoAlias = Endo;
