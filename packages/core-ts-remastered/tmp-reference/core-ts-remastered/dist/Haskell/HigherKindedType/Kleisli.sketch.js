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
var Kleisli;
Kleisli = (function (run) { return U.define(function (Kleisli_) { return ({
    run: run,
    compose: function (Monad) { return function (k) { return (Kleisli(function (t2) { return (U.apply(k.run(t2))(U.apply_(function (lhs) { return Monad.bind(lhs)(run); }))(function (_) { return _; })); })); }; },
}); }); });
var Kleisli_ = function (Monad) { return function (run) { return U.define(function () { return ({
    run: run,
    compose: function (k) { return (Kleisli_(Monad)(function (t2) { return (U.apply(k.run(t2))(U.apply_(function (lhs) { return Monad.bind(lhs)(run); }))(function (_) { return _; })); })); },
}); }); }; };
var k = U.placeholder();
k.run;
k.compose;
k.compose(U.placeholder())(U.placeholder()).compose;
var k0 = Kleisli(function (value) { return Type.Data.Maybe.Just((value * 2)); });
