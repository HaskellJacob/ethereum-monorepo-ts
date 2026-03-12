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
exports.TupleSymbols = exports.TupleMixin = exports.Tuple = void 0;
var P = __importStar(require("lib/Primitive"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Tuple/TypeClass"));
var TupleSymbols = {
    Tuple: Symbol('Tuple T0 T1'),
    value0: Symbol('Tuple.prototype.value0'),
    value1: Symbol('Tuple.prototype.value1'),
};
exports.TupleSymbols = TupleSymbols;
var _ = TupleSymbols;
var TupleMixin = function () { return new C.Mixin(function () {
    var Tuple = new C.Class(function () { });
    Tuple.prototype.Tuple = function (name) {
        return this[_[name]];
    };
    Tuple.prototype.fst = function () {
        return this[_.value0];
    };
    Tuple.prototype.snd = function () {
        return this[_.value1];
    };
    Tuple.prototype.swap = function () {
        return this.newTuple(this[_.value1], this[_.value0]);
    };
    Tuple.prototype.bimap = function (lmap, rmap) {
        return this.newTuple(lmap(this[_.value0]), rmap(this[_.value1]));
    };
    return Tuple;
}); };
exports.TupleMixin = TupleMixin;
var Tuple = (function () {
    var Tuple;
    var TupleBase = function () { return (function () {
        var TupleBase = new C.Class(function (fst, snd) {
            this[_.Tuple] = true;
            this[_.value0] = fst;
            this[_.value1] = snd;
        });
        TupleBase.prototype.newTuple = function (fst, snd) { return new (TupleAlias())(fst, snd); };
        return TupleBase;
    })(); };
    Tuple = function () { return (function () {
        var Tuple = (C.mix(TupleBase())
            .with(TupleMixin())
            .Class());
        return Tuple;
    })(); };
    var fst;
    fst = function (tuple) { return tuple.fst(); };
    var snd;
    snd = function (tuple) { return tuple.snd(); };
    var curry;
    curry = function (f) { return function (t0) { return function (t1) { return (f(new (TupleAlias())(t0, t1))); }; }; };
    var uncurry;
    uncurry = function (f) { return function (tuple) { return (f(fst(tuple))(snd(tuple))); }; };
    var swap;
    swap = function (tuple) { return tuple.swap(); };
    return P.Object.assign(Tuple, {
        fst: fst,
        snd: snd,
        curry: curry,
        uncurry: uncurry,
        swap: swap,
        TypeClass: TypeClass,
    });
})();
exports.Tuple = Tuple;
var TupleAlias = Tuple;
