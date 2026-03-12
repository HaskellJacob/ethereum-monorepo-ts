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
var Dual_1 = require("lib/Haskell/Type/Data/Monoid/Dual");
var Show = (function (Show0) {
    return TypeClass.GHC.Show1({
        show: function (dual) { return Show0.show(dual.unwrap()); },
    });
});
var Semigroup = (function (Semigroup0) {
    return TypeClass.Data.Semigroup1({
        append: function (dual0) { return function (dual1) { return (dual0.newDual(Semigroup0.append(dual1.unwrap())(dual0.unwrap()))); }; }
    });
});
var Monoid = (function (Monoid0) {
    return TypeClass.Data.Monoid1(__assign(__assign({}, Semigroup(Monoid0)), { mempty: function () { return new ((0, Dual_1.Dual)())(Monoid0.mempty()); } }));
});
var Data = {
    Semigroup: Semigroup,
    Monoid: Monoid,
};
exports.Data = Data;
var Control = {};
exports.Control = Control;
var GHC = {
    Show: Show
};
exports.GHC = GHC;
