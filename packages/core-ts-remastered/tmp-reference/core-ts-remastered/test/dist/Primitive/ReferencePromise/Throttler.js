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
var P = __importStar(require("lib/Primitive"));
var throttler = new P.ReferencePromise.Throttler(1 + 1);
throttler.call(function (value) { return (P.ReferencePromise.resolve(value)
    .then(function (value) { return console.log({ value: value }); })
    .then(function () { return P.ReferencePromise.await(3e3).then(function () { return value; }); })); }, [33])
    .then(function (value0) { return console.log({ value0: value0 }); });
throttler.call(function (value) {
    var _this = this;
    return (P.ReferencePromise.resolve(value)
        .then(function (value) { return console.log({ a: _this.a, value: value }); })
        .then(function () { return P.ReferencePromise.await(3e3).then(function () { return P.Tuple(_this.a * value); }); }));
}, [33], { a: 10 })
    .then(function (value1) { return console.log({ value1: value1 }); });
