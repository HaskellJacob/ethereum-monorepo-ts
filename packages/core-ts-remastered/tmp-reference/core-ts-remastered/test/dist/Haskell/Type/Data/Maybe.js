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
var maybe = Type.Data.Maybe.Just(new Type.Data.Int(11));
maybe = Type.Data.Maybe.Nothing();
(function () {
    U.apply(maybe.cata({
        //Just: (value, _) => Type.Data.Maybe.TypeClass.Control.Applicative.pure(value.sub(new Type.Data.Int(9))),
        Nothing: function (_) { return Type.Data.Maybe.Just(Type.Data.Int.zero()); },
        _: function (_) { return _; }
    }))(U.apply_(function (_) { return _; }))(U.apply_(function (_) { return Type.Data.Maybe.TypeClass.GHC.Show(Type.Data.Int.TypeClass.GHC.Show).show(_); }))(U.apply_(function (_) { return _.toString(); }))(console.log);
})();
