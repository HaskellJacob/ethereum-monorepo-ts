"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.h = exports.haskell = void 0;
var Common_1 = require("lib/Util/Common");
var Haskell = (0, Common_1.define)(function (Haskell) { return ({
    id: function (_) { return _; },
    const: function (a) { return function (b) { return a; }; },
    flip: function (f) { return function (b) { return function (a) { return f(a)(b); }; }; },
    compose: function (fBC) { return function (fAB) { return function (a) { return fBC(fAB(a)); }; }; },
    '(.)': function (_) { return Haskell().compose(_); },
    '($)': function (fAB) { return function (a) { return fAB(a); }; },
    apply: function (_) { return Haskell()['($)'](_); },
    '(&)': function (a) { return function (fAB) { return fAB(a); }; },
    fix: function (f) { return ((0, Common_1.define)(function (recThunk) { return (f(function (_) { return recThunk()(_); })); })); },
    on: function (fBBC) { return function (fAB) { return function (a0) { return function (a1) { return fBBC(fAB(a0))(fAB(a1)); }; }; }; },
}); });
var haskell;
exports.haskell = haskell;
exports.h = haskell;
exports.h = exports.haskell = haskell = function (method) { return Haskell[method]; };
