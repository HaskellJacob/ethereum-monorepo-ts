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
var Type = __importStar(require("lib/Haskell/Type"));
var U = __importStar(require("lib/Util"));
var Kleisli_1 = require("lib/Haskell/HigherKindedType/Kleisli");
var Kleisli = (0, Kleisli_1.KleisliWithMonad)(Type.Data.Maybe.TypeClass.Control.Monad);
U.apply(Kleisli(function (a) { return Type.Data.Maybe.Just(new Type.Data.String("".concat(a * 2))); }))(U.apply_(function (lhs) { return lhs.compose(Kleisli(function (as) { return Type.Data.Maybe.Just(as[0] * 3); })); }))(U.apply_(function (rhs) { return Kleisli(function (a) { return Type.Data.Maybe.Just(new Type.Data.Int(Number(a.toString()))); }).compose(rhs); }))(U.apply_(function (kleisli) { return kleisli.run([33]); }))(U.apply_(function (maybe) { return Type.Data.Maybe.TypeClass.GHC.Show(Type.Data.Int.TypeClass.GHC.Show).show(maybe); }))(U.apply_(function (string) { return console.log(string.toString()); }))(function (_) { return _; });
