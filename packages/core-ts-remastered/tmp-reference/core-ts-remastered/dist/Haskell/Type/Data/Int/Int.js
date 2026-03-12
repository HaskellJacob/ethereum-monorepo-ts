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
exports.IntSymbols = exports.IntMixin = exports.Int = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Int/TypeClass"));
var IntSymbols = {
    Int: Symbol('Int'),
    number: Symbol('Int.prototype.number'),
};
exports.IntSymbols = IntSymbols;
var _ = IntSymbols;
var IntMixin = new C.Mixin(function () {
    var Int = new C.Class(function () { });
    Int.prototype.Int = function (name) {
        return this[_[name]];
    };
    Int.prototype.unwrap = function () {
        return this[_.number];
    };
    Int.prototype.add = function (other) {
        return this.newInt(this.unwrap() + other.unwrap());
    };
    Int.prototype.mul = function (other) {
        return this.newInt(this.unwrap() * other.unwrap());
    };
    Int.prototype.sub = function (other) {
        return TypeClass.Data.Ring.sub(this)(other);
    };
    Int.prototype.negate = function () {
        return this.newInt(-this.unwrap());
    };
    Int.prototype.abs = function () {
        var int = this.unwrap();
        return this.newInt(int < 0 ? -int : int);
    };
    Int.prototype.signum = function () {
        var int = this.unwrap();
        return this.newInt(int < 0 ? -1 : 1);
    };
    return Int;
});
exports.IntMixin = IntMixin;
var Int = (function () {
    var Int = U.placeholder();
    var IntBase = (function () {
        var IntBase = new C.Class(function (number) {
            if (number === void 0) { number = 0; }
            this[_.Int] = true;
            this[_.number] = number;
        });
        IntBase.prototype.newInt = function (number) { return new IntAlias(number); };
        return IntBase;
    })();
    Int = (C.mix(IntBase)
        .with(IntMixin)
        .Class());
    var add;
    add = function (a) { return function (b) { return a.add(b); }; };
    var mul;
    mul = function (a) { return function (b) { return a.mul(b); }; };
    var one;
    one = function () { return new IntAlias(1); };
    var zero;
    zero = function () { return new IntAlias(0); };
    var sub;
    sub = function (a) { return function (b) { return a.sub(b); }; };
    var negate;
    negate = function (a) { return a.negate(); };
    var abs;
    abs = function (a) { return a.abs(); };
    var signum;
    signum = function (a) { return a.signum(); };
    return P.Object.assign(Int, {
        Base: IntBase,
        add: add,
        mul: mul,
        one: one,
        zero: zero,
        sub: sub,
        negate: negate,
        abs: abs,
        signum: signum,
        TypeClass: {
            Data: TypeClass.Data,
            GHC: TypeClass.GHC,
        },
    });
})();
exports.Int = Int;
var IntAlias = Int;
