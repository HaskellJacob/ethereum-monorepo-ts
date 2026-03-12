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
var parser_1 = require("./parser");
var json_grammar_ast_1 = require("./json-grammar-ast");
var AST = __importStar(require("./json-ast"));
var Char = parser_1.Rule.Char, NotChar = parser_1.Rule.NotChar, EOF = parser_1.Rule.EOF, Terminator = parser_1.Rule.Terminator, Optional = parser_1.Rule.Optional, Any = parser_1.Rule.Any, All = parser_1.Rule.All, Capture = parser_1.Rule.Capture, Before = parser_1.Rule.Before, After = parser_1.Rule.After, Plus = parser_1.Rule.Plus, Star = parser_1.Rule.Star, Ignore = parser_1.Rule.Ignore, GlobalIgnore = parser_1.Rule.GlobalIgnore, Constant = parser_1.Rule.Constant;
var Space = Plus(Char(" \t\n\r"));
var dummyPattern0 = '_dummytag0_';
var dummyPattern1 = '_dummytag1_';
var DummyTag0 = Plus(Constant(dummyPattern0));
var DummyTag1 = Plus(Constant(dummyPattern1));
var str = "(\n{" + dummyPattern0 + dummyPattern0 + "\n  \"a\": [\n    1,\n    3,\n    [" + dummyPattern0 + " " + dummyPattern1 + dummyPattern1 + "\n      'run1',\n      \"run0\",\n      {\n        \"spread\": 1,\n        \"run2\": \"yo\",\n        'run3': [\n          1,\n          \"str\"\n        ],\n        ddd: 2,\n        \"dummytagh\": 3\n      },\n      {\n        \"dd\": {\n          \"ee\": [" + dummyPattern1 + "  " + dummyPattern0 + "\n            1,\n            3,\n            5,\n            4,\n            \"less\"\n          ]\n        }\n      },\n      [\n        null,\n        true\n      ],\n      4\n    ],\n    5\n  ],\n  \"b\": {\n    \"c\": [\n      {\n        \"d\": 123\n      }\n    ]\n  }" + dummyPattern0 + dummyPattern0 + "\n}\n)";
var grammar = ((0, parser_1.parse)(GlobalIgnore(Any(Space, DummyTag0, DummyTag1))(All(Char('('), (0, json_grammar_ast_1.JSON)(), Char(')'))), str, //`( {a: "ab\n\bs${dummyPattern0} ",'b':"123"${dummyPattern0}, c: {d:['lol',"hi",{a:""},],e:{}${dummyPattern0}${dummyPattern1}  ${dummyPattern0}${dummyPattern0}}}${dummyPattern0})`,
null));
console.log(JSON.stringify({
    v: AST.parse(grammar)
}, null, 2));
