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
exports.Kleisli = exports.GHC = exports.Control = exports.Data = void 0;
var TypeClass = __importStar(require("lib/Haskell/TypeClass"));
var Type = __importStar(require("lib/Haskell/Type"));
var U = __importStar(require("lib/Util"));
var Kleisli_1 = require("lib/Haskell/HigherKindedType/Kleisli");
var Functor = (TypeClass.Data.Functor1({
    fmap: function (fAB) { return function (maybeA) { return maybeA.map(fAB); }; },
}));
var Apply = (TypeClass.Control.Apply1(__assign(__assign({}, Functor), { apply: function (maybeAB) { return function (maybeA) { return (maybeAB.cata({
        Just: function (fAB) { return Functor.fmap(fAB)(maybeA); },
        Nothing: function () { return maybeA.newNothing(); },
    })); }; } })));
var Applicative = (TypeClass.Control.Applicative1(__assign(__assign({}, Apply), { pure: function (a) { return Type.Data.Maybe.Just(a); } })));
var Bind = (TypeClass.Control.Bind1(__assign(__assign({}, Apply), { bind: function (maybeA) { return function (f) { return (maybeA.cata({
        Just: function (a) { return f(a); },
        Nothing: function () { return Type.Data.Maybe.Nothing(); },
    })); }; } })));
var Monad = (TypeClass.Control.Monad1(__assign(__assign({}, Applicative), Bind)));
var Alternative = (function () { return TypeClass.Control.Alternative1(__assign(__assign({}, Applicative), { empty: function () { return Type.Data.Maybe.Nothing(); }, pick: function (maybe0) { return function (maybe1) { return (maybe0.cata({
        Nothing: function () { return maybe1; },
        Just: function () { return maybe0; },
    })); }; } })); });
var Show = (function (Show0) { return TypeClass.GHC.Show1({
    show: function (maybe0) { return (maybe0.cata({
        Just: function (value) { return new Type.Data.String('(Maybe.Just ').concat(Show0.show(value)).concat(new Type.Data.String(')')); },
        Nothing: function () { return new Type.Data.String('(Maybe.Nothing)'); }
    })); }
}); });
var Eq = (function (Eq0) { return TypeClass.Data.Eq1({
    equal: function (maybe0) { return function (maybe1) { return (maybe0.cata({
        Just: function (value0) { return (maybe1.cata({
            Just: function (value1) { return Eq0.equal(value0)(value1); },
            Nothing: function () { return Type.Data.Bool.False(); },
        })); },
        Nothing: function () { return (maybe1.cata({
            Just: function (value1) { return Type.Data.Bool.False(); },
            Nothing: function () { return Type.Data.Bool.True(); },
        })); },
    })); }; },
}); });
var Kleisli_Semigroupoid = (TypeClass.Control.Semigroupoid2({
    compose: function (kleisliBC) { return function (kleisliAB) { return kleisliBC.compose(kleisliAB); }; },
}));
var Kleisli_Category = (TypeClass.Control.Category2(__assign(__assign({}, Kleisli_Semigroupoid), { id: function () { return (U.apply(Type.Data.Maybe.TypeClass.Control.Monad)(function (Monad) { return ((0, Kleisli_1.KleisliWithMonad)(Monad)(function (_) { return Monad.return(_); })); })); } })));
var Data = {
    Functor: Functor,
    Eq: Eq,
};
exports.Data = Data;
var Control = {
    Apply: Apply,
    Applicative: Applicative,
    Bind: Bind,
    Monad: Monad,
    Alternative: Alternative,
};
exports.Control = Control;
var GHC = {
    Show: Show,
};
exports.GHC = GHC;
var Kleisli = {
    Data: {},
    Control: {
        Semigroupoid: Kleisli_Semigroupoid,
        Category: Kleisli_Category,
    },
    GHC: {},
};
exports.Kleisli = Kleisli;
