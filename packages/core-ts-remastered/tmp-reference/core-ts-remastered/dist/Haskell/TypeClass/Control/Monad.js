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
exports.Monad2 = exports.Monad1 = exports.Monad = void 0;
var U = __importStar(require("lib/Util"));
var Applicative_1 = require("lib/Haskell/TypeClass/Control/Applicative");
var Bind_1 = require("lib/Haskell/TypeClass/Control/Bind");
var Monad = function (minimal) { return U.define(function (Monad) { return (__assign(__assign(__assign(__assign({}, (0, Applicative_1.Applicative)(minimal)), (0, Bind_1.Bind)(minimal)), minimal), { return: function (_0) { return Monad().pure(_0); }, 'fmap_Monad': function (fnAB) { return function (fA) { return (Monad().bind(fA)(function (a) { return (Monad().return(fnAB(a))); })); }; }, 'apply_Monad': function (fAB) { return function (fA) { return (Monad().bind(fAB)(function (fnAB) { return (Monad().bind(fA)(function (a) { return (Monad().return(fnAB(a))); })); })); }; } })); }); };
exports.Monad = Monad;
var Monad1;
exports.Monad1 = Monad1;
exports.Monad1 = Monad1 = Monad;
var Monad2;
exports.Monad2 = Monad2;
exports.Monad2 = Monad2 = Monad;
