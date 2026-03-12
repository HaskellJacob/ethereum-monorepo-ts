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
exports.Bind2 = exports.Bind1 = exports.Bind = void 0;
var U = __importStar(require("lib/Util"));
var Apply_1 = require("lib/Haskell/TypeClass/Control/Apply");
var Bind = function (minimal) { return U.define(function (Bind) { return (__assign(__assign(__assign({}, (0, Apply_1.Apply)(minimal)), minimal), { '(>>=)': function (_) { return Bind().bind(_); }, bindFst: function (fA) { return function (fn) { return (Bind().bind(fA)(function (a) { return (Bind().ffmap(fn(a))(function () { return a; })); })); }; }, bindSnd: function (_0) { return Bind().bind(_0); }, sequence: function (fA) { return function (fB) { return (Bind().bind(fA)(function () { return fB; })); }; } })); }); };
exports.Bind = Bind;
var Bind1;
exports.Bind1 = Bind1;
exports.Bind1 = Bind1 = Bind;
var Bind2;
exports.Bind2 = Bind2;
exports.Bind2 = Bind2 = Bind;
