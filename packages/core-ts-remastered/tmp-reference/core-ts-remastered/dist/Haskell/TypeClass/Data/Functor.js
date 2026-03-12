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
exports.Functor2 = exports.Functor1 = exports.Functor = void 0;
var U = __importStar(require("lib/Util"));
var Functor;
exports.Functor = Functor;
exports.Functor = Functor = function (minimal) { return U.define(function (Functor) { return (__assign(__assign({}, minimal), { '(<$>)': function (_) { return Functor().fmap(_); }, lfmap: function (a) { return (U.apply(a)(U.apply_(U.h('const')))(U.apply_(Functor().fmap))(function (_) { return _; })); }, rfmap: function (_0) { return function (_1) { return (U.apply(Functor().lfmap)(U.apply_(function (_) { return function (_0) { return function (_1) { return _(_0)(_1); }; }; }))(U.apply_(U.h('flip')))(function (_) { return _(_0)(_1); })); }; }, ffmap: function (_0) { return function (_1) { return (U.apply(Functor().fmap)(U.apply_(function (_) { return function (_0) { return function (_1) { return _(_0)(_1); }; }; }))(function (_) { return _(_1)(_0); })); }; } })); }); };
var Functor1;
exports.Functor1 = Functor1;
exports.Functor1 = Functor1 = Functor;
var Functor2;
exports.Functor2 = Functor2;
exports.Functor2 = Functor2 = Functor;
