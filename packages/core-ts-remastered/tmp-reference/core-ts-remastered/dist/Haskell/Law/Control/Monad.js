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
var U = __importStar(require("lib/Util"));
var Util_1 = require("lib/Haskell/Law/Util");
var MonadLaw = U.define(function (MonadLaw) { return (function (Monad) { return ({
    'left identity': (function (args) {
        return function (compare) { return (compare(Monad['(>>=)'](Monad.return(args.a))(args.k))(args.k(args.a))); };
    }),
    'right identity': (function (args) {
        return function (compare) { return (compare(Monad['(>>=)'](args.m)(Monad.return))(args.m)); };
    }),
    'associativity': (function (args) {
        return function (compare) { return (compare(U.apply(function (x) { return (Monad['(>>=)'](args.k(x))(args.h)); })(U.apply_(function (rhs) { return Monad['(>>=)'](args.m)(rhs); }))(function (_) { return _; }))(U.apply(Monad['(>>=)'](args.m)(args.k))(U.apply_(function (lhs) { return Monad['(>>=)'](lhs)(args.h); }))(function (_) { return _; }))); };
    }),
    'monad and applicative 0': (function (args) {
        return function (compare) { return ((0, Util_1.compareFunctions1)(function (_) { return Monad.return(_); })(function (_) { return Monad.pure(_); })(compare)(args.a)); };
    }),
    'monad and applicative 1': (function (args) {
        return function (compare) {
            args.f = function (x1) { return (U.apply(function (x2) { return (Monad.return(x1(x2))); })(U.apply_(function (rhs) { return Monad['(>>=)'](args.m2)(rhs); }))(function (_) { return _; })); };
            return (compare(Monad['<*>'](args.m1)(args.m2))(Monad['(>>=)'](args.m1)(args.f)));
        };
    }),
    'monad and applicative 2': (function (args) {
        return function (compare) {
            args.return = Monad.return;
            return (compare(Monad['(<$>)'](args.f)(args.xs))(Monad['(>>=)'](args.xs)(U.compose(args.return, args.f))));
        };
    }),
}); }); });
