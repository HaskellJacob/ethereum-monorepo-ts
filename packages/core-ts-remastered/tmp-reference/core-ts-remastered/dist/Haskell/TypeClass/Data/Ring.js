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
exports.Ring2 = exports.Ring1 = exports.Ring0 = exports.Ring = void 0;
var U = __importStar(require("lib/Util"));
var Semiring_1 = require("lib/Haskell/TypeClass/Data/Semiring");
var Ring;
exports.Ring = Ring;
exports.Ring = Ring = function (minimal) { return U.define(function (Ring) { return (__assign(__assign(__assign({}, (0, Semiring_1.Semiring)(minimal)), { sub: function (a) { return function (b) { return (Ring().add(a)(Ring().negate(b))); }; }, negate: function (a) { return (Ring().sub(Ring().zero())(a)); } }), minimal)); }); };
var Ring0;
exports.Ring0 = Ring0;
exports.Ring0 = Ring0 = Ring;
var Ring1;
exports.Ring1 = Ring1;
exports.Ring1 = Ring1 = Ring;
var Ring2;
exports.Ring2 = Ring2;
exports.Ring2 = Ring2 = Ring;
