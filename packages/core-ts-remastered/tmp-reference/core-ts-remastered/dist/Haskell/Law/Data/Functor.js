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
exports.Functor = void 0;
var U = __importStar(require("lib/Util"));
var Util_1 = require("lib/Haskell/Law/Util");
var FunctorLaw = U.define(function (FunctorLaw) { return (function (Functor) { return ({
    identity: (function (args) {
        return function (compare) { return ((0, Util_1.compareFunctions1)(Functor.fmap(args.id0))(args.id1)(compare)(args.fA)); };
    }),
    composition: (function (args) {
        return function (compare) { return ((0, Util_1.compareFunctions1)(Functor.fmap(U.compose(args.f, args.g)))(U.compose(Functor.fmap(args.f), Functor.fmap(args.g)))(compare)(args.fA)); };
    }),
}); }); });
exports.Functor = FunctorLaw;
