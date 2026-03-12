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
var Law = __importStar(require("lib/Haskell/Law"));
var Type = __importStar(require("lib/Haskell/Type"));
var MaybeFunctorLaw = Law.Data.Functor(Type.Data.Maybe.TypeClass.Data.Functor);
console.log(MaybeFunctorLaw.identity({
    fA: Type.Data.Maybe.Just(new Type.Data.Int(3)),
    id0: function (_) { return _; },
    id1: function (_) { return _; },
})(Type.Data.Maybe.TypeClass.Data.Eq(Type.Data.Int.TypeClass.Data.Eq).equal));
console.log(MaybeFunctorLaw.composition({
    fA: Type.Data.Maybe.Just(33),
    f: function (_) { return new Type.Data.String("".concat(_ + 1)); },
    g: function (_) { return _ * 2; }
})(Type.Data.Maybe.TypeClass.Data.Eq(Type.Data.String.TypeClass.Data.Eq).equal));
