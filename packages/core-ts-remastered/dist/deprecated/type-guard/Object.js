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
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var $T = __importStar(require("lib/type-primitive"));
var $Object;
exports.Object = $Object = (function (guards) {
    return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        if (target !== null &&
            typeof target === 'object') {
            for (var k in guards) {
                //if (k in target) {
                var result = guards[k].validate(target[k]);
                if (result.type === 'error') {
                    result.stackTrace.path.push(k);
                    return result;
                }
                //}
            }
            return success();
        }
        return error(target);
    }, function (target) {
        if (target !== null &&
            typeof target === 'object') {
            for (var k in guards) {
                if (k in target) {
                    if (!guards[k](target[k])) {
                        return false;
                    }
                }
                else {
                    return false;
                }
            }
            return true;
        }
        return false;
    }, function (depth) { return ['Object', $T.Object.map(guards)(function (guard) { return guard.tag(depth + 1); })]; });
});
exports.default = $Object;
