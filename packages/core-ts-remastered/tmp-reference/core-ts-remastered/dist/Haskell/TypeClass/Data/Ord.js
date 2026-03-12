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
exports.Ord2 = exports.Ord1 = exports.Ord0 = exports.Ord = void 0;
var U = __importStar(require("lib/Util"));
var Type = __importStar(require("lib/Haskell/Type"));
var Eq_1 = require("lib/Haskell/TypeClass/Data/Eq");
var Ord;
exports.Ord = Ord;
exports.Ord = Ord = function (minimal) { return U.define(function (Ord) { return (__assign(__assign(__assign({ compare: function (a) { return function (b) { return (Ord().equal(a)(b).cata({
        True: function () { return Type.Data.Ordering.EQ(); },
        False: function () { return (Ord().lte(a)(b).cata({
            True: function () { return Type.Data.Ordering.LT(); },
            False: function () { return Type.Data.Ordering.GT(); },
        })); }
    })); }; }, lte: function (a) { return function (b) { return (Ord().compare(a)(b).cata({
        GT: function () { return Type.Data.Bool.False(); },
        _: function () { return Type.Data.Bool.True(); },
    })); }; } }, (0, Eq_1.Eq)(minimal)), minimal), { lt: function (a) { return function (b) { return (Ord().compare(a)(b).cata({
        LT: function () { return Type.Data.Bool.True(); },
        _: function () { return Type.Data.Bool.False(); },
    })); }; }, gt: function (a) { return function (b) { return (Ord().compare(a)(b).cata({
        GT: function () { return Type.Data.Bool.True(); },
        _: function () { return Type.Data.Bool.False(); },
    })); }; }, gte: function (a) { return function (b) { return (Ord().compare(a)(b).cata({
        LT: function () { return Type.Data.Bool.False(); },
        _: function () { return Type.Data.Bool.True(); },
    })); }; }, min: function (a) { return function (b) { return (Ord().lte(a)(b).cata({
        True: function () { return a; },
        False: function () { return b; },
    })); }; }, max: function (a) { return function (b) { return (Ord().lte(b)(a).cata({
        True: function () { return a; },
        False: function () { return b; },
    })); }; }, clamp: function (min) { return function (max) { return function (target) { return (Ord().lte(target)(min).cata({
        True: function () { return min; },
        False: function () { return (Ord().lte(max)(target).cata({
            True: function () { return max; },
            False: function () { return target; },
        })); },
    })); }; }; }, between: function (min) { return function (max) { return function (target) { return (Ord().equal(target)(Ord().clamp(min)(max)(target))); }; }; } })); }); };
var Ord0;
exports.Ord0 = Ord0;
exports.Ord0 = Ord0 = Ord;
var Ord1;
exports.Ord1 = Ord1;
exports.Ord1 = Ord1 = Ord;
var Ord2;
exports.Ord2 = Ord2;
exports.Ord2 = Ord2 = Ord;
