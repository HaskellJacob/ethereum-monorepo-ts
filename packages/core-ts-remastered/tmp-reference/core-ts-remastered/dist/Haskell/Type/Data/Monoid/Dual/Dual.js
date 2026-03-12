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
exports.DualSymbols = exports.DualMixin = exports.Dual = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Monoid/Dual/TypeClass"));
var DualSymbols = {
    Dual: Symbol('Dual T0'),
    value: Symbol('Dual.prototype.value'),
};
exports.DualSymbols = DualSymbols;
var _ = DualSymbols;
var DualMixin = function () { return new C.Mixin(function () {
    var Dual = new C.Class(function () {
        this[_.Dual] = true;
    });
    Dual.prototype.Dual = function (name) {
        return this[_[name]];
    };
    Dual.prototype.unwrap = function () {
        return this.Dual('value');
    };
    return Dual;
}); };
exports.DualMixin = DualMixin;
var Dual = (function () {
    var Dual = U.placeholder();
    var DualBase = function () { return (function () {
        var DualBase = new C.Class(function (value) {
            this[_.Dual] = true;
            this[_.value] = value;
        });
        DualBase.prototype.newDual = function (value) { return new (DualAlias())(value); };
        return DualBase;
    })(); };
    Dual = function () { return (function () {
        var Dual = (C.mix(DualBase())
            .with(DualMixin())
            .Class());
        return Dual;
    })(); };
    return P.Object.assign(Dual, {
        TypeClass: TypeClass,
    });
})();
exports.Dual = Dual;
var DualAlias = Dual;
