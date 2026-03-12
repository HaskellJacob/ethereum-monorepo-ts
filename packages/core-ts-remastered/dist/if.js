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
exports.ifHasType = exports.ifHasValues = exports.ifHasValue = exports.ifHasKey = void 0;
var $ = __importStar(require("lib/common"));
var ifHasKey;
exports.ifHasKey = ifHasKey = function (obj) { return function (key) { return function (onMatch, onNotMatch) { return (typeof obj[key] !== 'undefined' ?
    onMatch($.placeholder(obj)) :
    onNotMatch($.placeholder(obj))); }; }; };
var ifHasValue;
exports.ifHasValue = ifHasValue = function (obj) { return function (key, value) { return function (onMatch, onNotMatch) { return (obj[key] === value ?
    onMatch($.placeholder(obj)) :
    onNotMatch($.placeholder(obj))); }; }; };
var ifHasValues;
exports.ifHasValues = ifHasValues = function (obj) { return function (key) {
    var values = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        values[_i - 1] = arguments[_i];
    }
    return function (onMatch, onNotMatch) { return (values.some(function (value) { return obj[key] === value; }) ?
        onMatch($.placeholder(obj)) :
        onNotMatch($.placeholder(obj))); };
}; };
var ifHasType;
exports.ifHasType = ifHasType = function (obj) { return function (key, guard) { return function (onMatch, onNotMatch) { return (guard(obj[key]) ?
    onMatch($.placeholder(obj)) :
    onNotMatch($.placeholder(obj))); }; }; };
