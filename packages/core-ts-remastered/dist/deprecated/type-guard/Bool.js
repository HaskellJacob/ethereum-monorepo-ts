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
exports.Bool = void 0;
var $T = __importStar(require("lib/type-primitive"));
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Bool = (function () {
    var Bool;
    Bool = (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (typeof target === 'boolean') {
            return success();
        }
        return error(target);
    }, function (target) { return (typeof target === 'boolean'); }, function () { return ['Bool']; });
    var Bool_;
    Bool_ = (function (value) {
        return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
            if (Bool(target) && target == value) {
                return success();
            }
            return error(target);
        }, function (target) { return (Bool(target) && target == value); }, function () { return ['Bool', value]; });
    });
    return $T.Object.assign(Bool, {
        _: Bool_,
    });
})();
exports.Bool = Bool;
exports.default = Bool;
