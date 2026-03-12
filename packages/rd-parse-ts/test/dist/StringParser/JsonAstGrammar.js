"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var StringParser_1 = __importDefault(require("lib/StringParser"));
var Ast_1 = __importDefault(require("lib/Ast"));
var Rule = StringParser_1.default.Rule, Grammar = StringParser_1.default.Grammar;
var Char = Rule.Char, NotChar = Rule.NotChar, EOF = Rule.EOF, Terminator = Rule.Terminator, Optional = Rule.Optional, Any = Rule.Any, All = Rule.All, Capture = Rule.Capture, Before = Rule.Before, After = Rule.After, Plus = Rule.Plus, Star = Rule.Star, Ignore = Rule.Ignore, GlobalIgnore = Rule.GlobalIgnore, Constant = Rule.Constant;
var Space = Plus(Char(" \t\n\r"));
var dummyPattern0 = '_dummytag0_';
var dummyPattern1 = '_dummytag1_';
var DummyTag0 = Plus(Constant(dummyPattern0));
var DummyTag1 = Plus(Constant(dummyPattern1));
var str = "(\n{".concat(dummyPattern0).concat(dummyPattern0, "\n  \"a\": [\n    1,\n    3,\n    [").concat(dummyPattern0, " ").concat(dummyPattern1).concat(dummyPattern1, "\n      'run1',\n      \"run0\",\n      {\n        \"spread\": 1,\n        \"run2\": \"yo\",\n        'run3': [\n          1,\n          \"str\"\n        ],\n        ddd: 2,\n        \"dummytagh\": 3\n      },\n      {\n        \"dd\": {\n          \"ee\": [").concat(dummyPattern1, "  ").concat(dummyPattern0, "\n            1,\n            3,\n            5,\n            4,\n            \"less\"\n          ]\n        }\n      },\n      [\n        null,\n        true\n      ],\n      4\n    ],\n    5\n  ],\n  \"b\": {\n    \"c\": [\n      {\n        \"d\": 123\n      }\n    ]\n  }").concat(dummyPattern0).concat(dummyPattern0, "\n}\n)");
var ast = (Rule.parse(GlobalIgnore(Any(Space, DummyTag0, DummyTag1))(All(Char('('), Grammar.JsonAst(), Char(')'))), str, //`( {a: "ab\n\bs${dummyPattern0} ",'b':"123"${dummyPattern0}, c: {d:['lol',"hi",{a:""},],e:{}${dummyPattern0}${dummyPattern1}  ${dummyPattern0}${dummyPattern0}}}${dummyPattern0})`,
null));
console.log(JSON.stringify(ast, null, 2));
console.log(JSON.stringify({
    v: Ast_1.default.Json.Json.parse(ast)
}, null, 2));
