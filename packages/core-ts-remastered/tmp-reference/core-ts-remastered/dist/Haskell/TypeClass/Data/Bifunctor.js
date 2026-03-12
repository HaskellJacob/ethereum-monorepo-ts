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
exports.Bifunctor2 = exports.Bifunctor = void 0;
var U = __importStar(require("lib/Util"));
var Bifunctor = function (minimal) { return U.define(function (Bifunctor) { return (__assign(__assign({}, minimal), { lmap: function (fnAB) { return function (fAC) { return (Bifunctor().bimap(fnAB)(function (_) { return _; })(fAC)); }; }, first: function (_) { return Bifunctor().lmap(_); }, rmap: function (fnBC) { return function (fAB) { return (Bifunctor().bimap(function (_) { return _; })(fnBC)(fAB)); }; }, second: function (_) { return Bifunctor().rmap(_); } })); }); };
exports.Bifunctor = Bifunctor;
var Bifunctor2;
exports.Bifunctor2 = Bifunctor2;
exports.Bifunctor2 = Bifunctor2 = Bifunctor;
