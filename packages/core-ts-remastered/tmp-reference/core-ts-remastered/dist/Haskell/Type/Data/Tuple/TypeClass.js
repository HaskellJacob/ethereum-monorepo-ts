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
exports.GHC = exports.Control = exports.Data = void 0;
var TypeClass = __importStar(require("lib/Haskell/TypeClass"));
var String_1 = require("lib/Haskell/Type/Data/String");
var Bool_1 = require("lib/Haskell/Type/Data/Bool");
var Functor = (function () { return TypeClass.Data.Functor2({
    fmap: function (fAB) { return function (tuple) { return (tuple.newTuple(tuple.fst(), fAB(tuple.snd()))); }; },
}); });
var Show = (function (Show0, Show1) { return TypeClass.GHC.Show2({
    show: function (tuple) { return (new String_1.String('(Tuple ').concat(Show0.show(tuple.fst())).concat(new String_1.String(' ')).concat(Show1.show(tuple.snd())).concat(new String_1.String(')'))); }
}); });
var Eq = (function (Eq0, Eq1) { return TypeClass.Data.Eq2({
    equal: function (tuple0) { return function (tuple1) { return (Eq0.equal(tuple0.fst())(tuple1.fst()).cata({
        True: function () { return Eq1.equal(tuple0.snd())(tuple1.snd()); },
        False: function () { return Bool_1.Bool.False(); },
    })); }; }
}); });
var Ord = (function (Ord0, Ord1) { return TypeClass.Data.Ord2({
    compare: function (tuple0) { return function (tuple1) { return (Ord0.compare(tuple0.fst())(tuple1.fst()).cata({
        EQ: function () { return Ord1.compare(tuple0.snd())(tuple1.snd()); },
        _: function (_) { return _; },
    })); }; }
}); });
var Semigroupoid = (function () { return TypeClass.Control.Semigroupoid2({
    compose: function (tupleBC) { return function (tupleAB) { return (tupleAB.newTuple(tupleAB.fst(), tupleBC.snd())); }; },
}); });
var Data = {
    Functor: Functor,
    Eq: Eq,
    Ord: Ord,
};
exports.Data = Data;
var Control = {
    Semigroupoid: Semigroupoid,
};
exports.Control = Control;
var GHC = {
    Show: Show,
};
exports.GHC = GHC;
