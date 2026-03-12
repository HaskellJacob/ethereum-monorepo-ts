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
exports.compareFunctions1 = void 0;
var Type = __importStar(require("lib/Haskell/Type"));
var compareFunctions1;
exports.compareFunctions1 = compareFunctions1;
exports.compareFunctions1 = compareFunctions1 = function (fn0) { return function (fn1) { return function (compare) {
    if (compare === void 0) { compare = function (a) { return function (b) { return new Type.Data.Bool(a === b ? 'True' : 'False'); }; }; }
    return (function () {
        var _0 = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            _0[_i] = arguments[_i];
        }
        return compare(fn0.apply(void 0, _0))(fn1.apply(void 0, _0));
    });
}; }; };
