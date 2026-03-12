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
exports.Int = void 0;
var T = __importStar(require("@jacob-haskell-curry/core/type"));
require("@jacob-haskell-curry/core/type-plus");
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Number_1 = require("@jacob-haskell-curry/core/type-guard/Number");
var String_1 = require("@jacob-haskell-curry/core/type-guard/String");
var Int = (function () {
    var Int = (function () {
        return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
            if ((0, Number_1.Number)().guard(target) && Math.floor(target) == target)
                resolve(self);
            else
                reject(self);
        }; }; }, 'Int', function (depth) { return ['Int']; });
    });
    var IntString = (function () {
        return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
            if ((0, String_1.String)().guard(target) && Int().guard(parseInt(target)))
                resolve(self);
            else
                reject(self);
        }; }; }, 'Int.String', function (depth) { return ['Int.String']; });
    });
    return T.Object.assign(Int, {
        String: IntString,
    });
})();
exports.Int = Int;
exports.default = Int;
