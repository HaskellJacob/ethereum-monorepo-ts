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
exports.GHC = exports.Control = exports.Data = void 0;
var TypeClass = __importStar(require("lib/Haskell/TypeClass"));
var Endo_1 = require("lib/Haskell/Type/Data/Monoid/Endo");
var Semigroup = (function () {
    return TypeClass.Data.Semigroup1({
        append: function (endo0) { return function (endo1) { return (endo0.newEndo(function (_) { return endo0.apply()(endo1.apply()(_)); })); }; }
    });
});
var Monoid = (function () {
    return TypeClass.Data.Monoid1(__assign(__assign({}, Semigroup()), { mempty: function () { return new ((0, Endo_1.Endo)())(); } }));
});
var Data = {
    Semigroup: Semigroup,
    Monoid: Monoid,
};
exports.Data = Data;
var Control = {};
exports.Control = Control;
var GHC = {};
exports.GHC = GHC;
