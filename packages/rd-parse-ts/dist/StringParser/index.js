"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StringParser = void 0;
var Rule_1 = __importDefault(require("lib/StringParser/Rule"));
var Grammar_1 = __importDefault(require("lib/StringParser/Grammar"));
var StringParser = {
    Rule: Rule_1.default,
    Grammar: Grammar_1.default,
};
exports.StringParser = StringParser;
exports.default = StringParser;
