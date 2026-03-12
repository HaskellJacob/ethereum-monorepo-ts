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
exports.String = void 0;
var type_1 = require("lib/type-guard/type");
var TP = __importStar(require("lib/type-primitive"));
var String;
String = ((0, type_1.newTypeGuard)(function (target, success, error) {
    if (typeof target === 'string') {
        return success();
    }
    return error(target);
}, function (target) { return (typeof target === 'string'); }, function () { return ['String']; }));
var String_;
String_ = function (value) { return ((0, type_1.newTypeGuard)(function (target, success, error) {
    if (String(target) &&
        target === value) {
        return success();
    }
    return error(target);
}, function (target) { return (String(target) &&
    target === value); }, function () { return ['String', value]; })); };
var $String = TP.Object.assign(String, {
    _: String_,
});
exports.String = $String;
