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
exports.Eq2 = exports.Eq1 = exports.Eq0 = exports.Eq = void 0;
var U = __importStar(require("lib/Util"));
var Eq;
exports.Eq = Eq;
exports.Eq = Eq = function (minimal) { return U.define(function (Eq) { return (__assign({ equal: function (a) { return function (b) { return Eq().notEqual(a)(b).not(); }; }, notEqual: function (a) { return function (b) { return Eq().equal(a)(b).not(); }; } }, minimal)); }); };
var Eq0;
exports.Eq0 = Eq0;
exports.Eq0 = Eq0 = Eq;
var Eq1;
exports.Eq1 = Eq1;
exports.Eq1 = Eq1 = Eq;
var Eq2;
exports.Eq2 = Eq2;
exports.Eq2 = Eq2 = Eq;
