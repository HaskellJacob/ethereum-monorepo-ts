"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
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
exports.Object = void 0;
var T = __importStar(require("@jacob-haskell-curry/core/type-plus"));
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var $Object = (function (guards) {
    var _a;
    return (_a = new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject, trNext) {
        if (target !== null &&
            typeof target === 'object') {
            var keys_1 = T.Object.keys(guards);
            ;
            (function loop(i, next) {
                if (i === void 0) { i = 0; }
                if (next === void 0) { next = function () { return loop(i + 1); }; }
                var key = keys_1[i];
                if (i == keys_1.length) {
                    resolve(self);
                }
                else {
                    guards[key].validate(target[key])(next, reject, trNext);
                }
            })();
        }
        else {
            reject(self);
        }
    }; }; }, 'Object', function (depth) { return ['Object', T.Object.map(guards)(function (guard) { return guard.fullTag(depth + 1); })]; }))
        .own.apply(_a, T.Object.keys(guards).map(function (key) { return guards[key]; }));
});
exports.Object = $Object;
exports.default = $Object;
