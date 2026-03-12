"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var U = __importStar(require("lib/Util"));
var Type = __importStar(require("lib/Haskell/Type"));
var Foldable = function (minimal) { return U.define(function (Foldable) { return (__assign({ foldMap: function (Monoid) { return function (fn) { return function (fA) { return (Foldable().foldr(function (a) { return function (b) { return Monoid.append(fn(a))(b); }; })(Monoid.mempty())(fA)); }; }; }, foldr: function (fnABB) { return function (b) { return function (fA) { return (U.apply(Foldable().foldMap(Type.Data.Monoid.Endo.TypeClass.Data.Monoid())(function (a) { return new (Type.Data.Monoid.Endo())(fnABB(a)); })(fA))(function (endoB) { return endoB.unwrap()(b); })); }; }; }, foldl: function (fnBAB) { return function (b) { return function (fA) { return (U.apply(Foldable().foldMap(Type.Data.Monoid.Dual.TypeClass.Data.Monoid(Type.Data.Monoid.Endo.TypeClass.Data.Monoid()))(function (a) { return (new (Type.Data.Monoid.Dual())(new (Type.Data.Monoid.Endo())(U.h('flip')(fnBAB)(a)))); })(fA))(function (dualEndoB) { return dualEndoB.unwrap().unwrap()(b); })); }; }; }, fold: function (_) { return Foldable().foldMap(_)(function (_) { return _; }); } }, minimal)); }); };
