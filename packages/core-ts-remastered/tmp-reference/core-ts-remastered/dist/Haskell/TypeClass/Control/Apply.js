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
exports.Apply2 = exports.Apply1 = exports.Apply = void 0;
var U = __importStar(require("lib/Util"));
var Functor_1 = require("lib/Haskell/TypeClass/Data/Functor");
var Apply;
exports.Apply = Apply;
exports.Apply = Apply = function (minimal) { return U.define(function (Apply) { return (__assign(__assign(__assign({ apply: function (_0) { return function (_1) { return (Apply().liftA2(function (_) { return _; })(_0)(_1)); }; }, liftA2: function (fnABC) { return function (fA) { return (U.apply(fA)(U.apply_(Apply().fmap(fnABC)))(U.apply_(Apply().apply))(function (_) { return _; })); }; } }, (0, Functor_1.Functor)(minimal)), minimal), { '<*>': function (_) { return Apply().apply(_); }, applyFst: function (fA) { return function (fB) { return (U.apply()(U.apply_(function () { return Apply().liftA2(U.h('const')); }))(function (_) { return _(fA)(fB); })); }; }, applySnd: function (fA) { return function (fB) { return (U.apply(U.placeholder())(U.apply_(function () { return Apply().lfmap(function (_) { return _; })(fA); }))(U.apply_(function (_) { return Apply().apply(_)(fB); }))(function (_) { return _; })); }; } })); }); };
var Apply1;
exports.Apply1 = Apply1;
exports.Apply1 = Apply1 = Apply;
var Apply2;
exports.Apply2 = Apply2;
exports.Apply1 = Apply1 = Apply;
