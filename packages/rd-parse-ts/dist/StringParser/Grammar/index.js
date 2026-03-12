"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Grammar = void 0;
var JsonGrammar_1 = require("lib/StringParser/Grammar/JsonGrammar");
var JsonAstGrammar_1 = require("lib/StringParser/Grammar/JsonAstGrammar");
var AbiGrammar_1 = require("lib/StringParser/Grammar/AbiGrammar");
var Grammar = {
    Json: JsonGrammar_1.Json,
    JsonAst: JsonAstGrammar_1.JsonAst,
    Abi: AbiGrammar_1.Abi,
};
exports.Grammar = Grammar;
exports.default = Grammar;
