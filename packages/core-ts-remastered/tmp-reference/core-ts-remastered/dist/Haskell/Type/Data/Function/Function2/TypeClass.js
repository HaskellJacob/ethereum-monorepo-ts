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
exports.Control = void 0;
var TypeClass = __importStar(require("lib/Haskell/TypeClass"));
var Type = __importStar(require("lib/Haskell/Type"));
var U = __importStar(require("lib/Util"));
var Semigroupoid = (TypeClass.Control.Semigroupoid2({
    compose: function (fBC) { return function (fAB) { return (fBC.compose(fAB)); }; }
}));
var Category = (TypeClass.Control.Category2(__assign(__assign({}, Semigroupoid), { id: function () { return new (Type.Data.Function2())(U.h('id')); } })));
var Arrow = (TypeClass.Control.Arrow2(U.define(function (Arrow) { return (__assign(__assign({}, Category), { arr: function (fnAB) { return (new (Type.Data.Function2())(fnAB)); }, product: function (fAB) { return function (fCD) { return (Arrow().arr(function (tupleAC) { return (tupleAC.bimap(fAB.unwrap(), fCD.unwrap())); })); }; } })); })));
var Control = {
    Semigroupoid: Semigroupoid,
    Category: Category,
    Arrow: Arrow,
};
exports.Control = Control;
