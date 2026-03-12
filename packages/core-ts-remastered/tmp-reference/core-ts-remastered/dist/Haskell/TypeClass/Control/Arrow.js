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
exports.Arrow2 = exports.Arrow = void 0;
var U = __importStar(require("lib/Util"));
var Category_1 = require("lib/Haskell/TypeClass/Control/Category");
var Type = __importStar(require("lib/Haskell/Type"));
var Arrow = function (minimal) { return U.define(function (Arrow) { return (__assign(__assign(__assign(__assign({}, (0, Category_1.Category)(minimal)), { first: function () { return function (fAB) { return (Arrow()['(***)'](fAB)(Arrow().id())); }; }, product: function (fAB) { return function (fCD) { return (U.apply()(U.apply_(function () { return Arrow().first()(fAB); }))(U.apply_(function (lhs) { return Arrow()['(>>>)'](lhs)(Arrow().arr(function (_) { return _.swap(); })); }))(U.apply_(function (lhs) { return Arrow()['(>>>)'](lhs)(Arrow().first()(fCD)); }))(U.apply_(function (lhs) { return Arrow()['(>>>)'](lhs)(Arrow().arr(function (_) { return _.swap(); })); }))(function (_) { return _; })); }; } }), minimal), { liftArrow: function (_) { return Arrow().arr(_); }, second: function () { return function (fAB) { return (Arrow()['(***)'](Arrow().id())(fAB)); }; }, '(***)': function (_) { return Arrow().product(_); }, fanout: function (fAB) { return function (fAC) { return (U.apply(Arrow().arr(function (_) { return new (Type.Data.Tuple())(_, _); }))(U.apply_(function (lhs) { return Arrow()['(>>>)'](lhs)(Arrow()['(***)'](fAB)(fAC)); }))(function (_) { return _; })); }; }, '(&&&)': function (_) { return Arrow().fanout(_); } })); }); };
exports.Arrow = Arrow;
var Arrow2;
exports.Arrow2 = Arrow2;
exports.Arrow2 = Arrow2 = Arrow;
