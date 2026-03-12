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
exports.GHC = exports.Control = exports.Data = void 0;
var TypeClass = __importStar(require("lib/Haskell/TypeClass"));
var Type = __importStar(require("lib/Haskell/Type"));
var U = __importStar(require("lib/Util"));
var Show = (TypeClass.GHC.Show0({
    show: function (int) { return (U.apply(new Type.Data.String("".concat(int.unwrap())))(U.apply_(function (rhs) { return new Type.Data.String('(Int ').concat(rhs); }))(U.apply_(function (lhs) { return lhs.concat(new Type.Data.String(')')); }))(function (_) { return _; })); },
}));
var Semiring = (TypeClass.Data.Semiring0({
    add: function (_) { return Type.Data.Int.add(_); },
    mul: function (_) { return Type.Data.Int.mul(_); },
    one: function () { return Type.Data.Int.one(); },
    zero: function () { return Type.Data.Int.zero(); },
}));
var Ring = (TypeClass.Data.Ring0(__assign(__assign({}, Semiring), { negate: function (_) { return Type.Data.Int.negate(_); } })));
var Num = (TypeClass.GHC.Num0(__assign(__assign({}, Ring), { abs: function (_) { return Type.Data.Int.abs(_); }, signum: function (_) { return Type.Data.Int.signum(_); } })));
var Eq = (TypeClass.Data.Eq0({
    equal: function (int0) { return function (int1) { return (new Type.Data.Bool(int0.unwrap() == int1.unwrap() ? 'True' : 'False')); }; }
}));
var Data = {
    Semiring: Semiring,
    Ring: Ring,
    Eq: Eq,
};
exports.Data = Data;
var Control = {};
exports.Control = Control;
var GHC = {
    Show: Show,
    Num: Num,
};
exports.GHC = GHC;
