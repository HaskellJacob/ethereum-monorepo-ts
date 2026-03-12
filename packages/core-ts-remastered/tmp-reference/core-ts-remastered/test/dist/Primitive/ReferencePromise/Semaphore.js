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
var semaphore = new P.ReferencePromise.Semaphore(1);
semaphore.acquire()
    .then(function (release) { return (console.log(semaphore.private('isLocked').apply(semaphore)),
    P.ReferencePromise.resolve(33)
        .then(console.log)
        .then(function () { return P.ReferencePromise.await(3e3); })
        .then(release)); })
    .then(function () { return (console.log('b'), console.log(semaphore.private('isLocked').apply(semaphore))); });
semaphore.acquire()
    .then(function (release) { return (P.ReferencePromise.resolve(22)
    .then(console.log)
    .then(release)); })
    .then(function () { return (console.log('c'), console.log(semaphore.private('isLocked').apply(semaphore))); });
