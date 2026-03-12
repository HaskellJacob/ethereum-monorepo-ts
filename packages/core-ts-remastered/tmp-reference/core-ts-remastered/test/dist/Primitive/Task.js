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
var Task_1 = require("lib/Primitive/Task");
var P = __importStar(require("lib/Primitive"));
new Task_1.Task(function (resolve, reject) {
    setTimeout(function () { return resolve(3); }, 1e3);
    /*reject(1);
    reject(2 as 1);*/
})
    .map(function (value) { return P.Tuple(value * 2); })
    .fork(function (value) { return console.log({ value0: value }); }, function (value) { return console.error(value); })
    .flatMap(function (value0) { return (new Task_1.Task(function (resolve, reject) {
    setTimeout(function () { return resolve(4); }, 1e3);
    //reject(2);
})
    .map(function (value1) { return "".concat(value0[0] * value1); })); })
    .fork(function (value) { return console.log({ value1: value }); }, function (value) { return console.error(value); })
    .flatMap(function (value1) { return (new Task_1.Task(function (resolve, reject) {
    resolve(new Task_1.Task(function (resolve, reject) {
        setTimeout(function () { return resolve(6); }, 3e3);
    }));
})
    .map(function (value2) {
    if (value2 != 6) {
        throw 4;
    }
    return parseInt(value1) + value2;
})); })
    .fork(function (value) { return console.log({ value2: value }); }, function (value) { return console.error(value); });
