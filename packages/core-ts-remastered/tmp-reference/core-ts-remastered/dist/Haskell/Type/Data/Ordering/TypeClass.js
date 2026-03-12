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
exports.GHC = exports.Control = exports.Data = void 0;
var TypeClass = __importStar(require("lib/Haskell/TypeClass"));
var String_1 = require("lib/Haskell/Type/Data/String");
var Show = TypeClass.GHC.Show0({
    show: function (ordering) { return (ordering.cata({
        LT: function () { return new String_1.String('Ordering.LT'); },
        EQ: function () { return new String_1.String('Ordering.EQ'); },
        GT: function () { return new String_1.String('Ordering.GT'); },
    })); },
});
var Data = {};
exports.Data = Data;
var Control = {};
exports.Control = Control;
var GHC = {
    Show: Show
};
exports.GHC = GHC;
