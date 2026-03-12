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
var maybe = Type.Data.Maybe.Just(4);
//maybe = Type.Data.Maybe.Nothing();
var maybe0 = Type.Data.Maybe.TypeClass.Data.Functor.fmap(function (value) { return new Type.Data.String("".concat(value * 2)); })(maybe);
var string0 = (Type.Data.Maybe.TypeClass.GHC.Show(Type.Data.String.TypeClass.GHC.Show).show(maybe0));
console.log(string0.toString());
var maybe1 = (Type.Data.Maybe.TypeClass.Control.Apply.liftA2(function (a) { return function (b) { return new Type.Data.String("".concat(a * b)); }; })(Type.Data.Maybe.Just(4))(Type.Data.Maybe.Just(6)));
var string1 = (Type.Data.Maybe.TypeClass.GHC.Show(Type.Data.String.TypeClass.GHC.Show).show(maybe1));
console.log(string1.toString());
