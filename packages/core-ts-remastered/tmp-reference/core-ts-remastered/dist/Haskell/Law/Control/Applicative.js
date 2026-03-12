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
var U = __importStar(require("lib/Util"));
var ApplicativeLaw = U.define(function (ApplicativeLaw) { return (function (Applicative) { return ({
    identity: (function (args) {
        return function (compare) {
            args.idA = function (_) { return _; };
            return (compare(U.apply(Applicative.pure(args.idA))(U.apply_(function (lhs) { return Applicative.apply(lhs)(args.fA); }))(function (_) { return _; }))(args.fA));
        };
    }),
    composition: (function (args) {
        return function (compare) { return (compare(U.apply(Applicative.pure(args['(.)']))(U.apply_(function (lhs) { return Applicative['<*>'](lhs)(args.u); }))(U.apply_(function (lhs) { return Applicative['<*>'](lhs)(args.v); }))(U.apply_(function (lhs) { return Applicative['<*>'](lhs)(args.w); }))(function (_) { return _; }))(U.apply(Applicative['<*>'](args.v)(args.w))(U.apply_(function (lhs) { return Applicative['<*>'](args.u)(lhs); }))(function (_) { return _; }))); };
    }),
    homomorphism: (function (args) {
        return function (compare) { return (compare(U.apply(Applicative.pure(args.f))(U.apply_(function (lhs) { return Applicative['<*>'](lhs)(Applicative.pure(args.x)); }))(function (_) { return _; }))(Applicative.pure(args.f(args.x)))); };
    }),
    interchange: (function (args) {
        return function (compare) {
            args['_ $ y'] = function (_) { return (U.h('($)'))(_)(args.y); };
            return (compare(Applicative['<*>'](args.u)(Applicative.pure(args.y)))(U.apply(args['_ $ y'])(U.apply_(function (lhs) { return Applicative['<*>'](Applicative.pure(lhs))(args.u); }))(function (_) { return _; })));
        };
    })
}); }); });
