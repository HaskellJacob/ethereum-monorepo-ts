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
var StringParser = __importStar(require("./"));
var Rule = StringParser.Rule, Grammar = StringParser.Grammar;
var Char = Rule.Char, NotChar = Rule.NotChar, EOF = Rule.EOF, Terminator = Rule.Terminator, Optional = Rule.Optional, Any = Rule.Any, All = Rule.All, Capture = Rule.Capture, Before = Rule.Before, After = Rule.After, Plus = Rule.Plus, Star = Rule.Star, Ignore = Rule.Ignore, GlobalIgnore = Rule.GlobalIgnore, Constant = Rule.Constant, Rename = Rule.Rename;
var Space = Plus(Char(" \t\n\r")());
Space = Rename(Rule.alias('Space'))(Space);
var dummyPattern0 = '_dummytag0_';
var dummyPattern1 = '_dummytag1_';
var DummyTag0 = Plus(Constant(dummyPattern0)());
DummyTag0 = Rename(Rule.alias('DummyTag0'))(DummyTag0);
var DummyTag1 = Plus(Constant(dummyPattern1)());
DummyTag1 = Rename(Rule.alias('DummyTag1'))(DummyTag1);
var str = "(\n{".concat(dummyPattern0).concat(dummyPattern0, "\n  \"a\": [\n    1,\n    3,\n    [").concat(dummyPattern0, " ").concat(dummyPattern1).concat(dummyPattern1, "\n      'run1',\n      \"run0\",\n      {\n        \"spread\": 1,\n        \"run2\": \"yo\",\n        'run3': [\n          1,\n          \"str\"\n        ],\n        ddd: 2,\n        \"dummytagh\": 3\n      },\n      {\n        \"dd\": {\n          \"ee\": [").concat(dummyPattern1, "  ").concat(dummyPattern0, "\n            1,\n            3,\n            5,\n            4,\n            \"less\"shittypi\n          ]\n        }\n      },\n      [\n        null,\n        true\n      ],\n      4\n    ],\n    5\n  ],\n  \"b\": {\n    \"c\": [\n      {\n        \"d\": 123\n      }\n    ]\n  }").concat(dummyPattern0).concat(dummyPattern0, "\n}\n)");
var json = (Rule.parse(GlobalIgnore(Any(Space, DummyTag0, DummyTag1))(All(Char('(')(), Grammar.Json, Char(')')())), str, //`( {a: "ab\n\bs${dummyPattern0} ",'b':"123"${dummyPattern0}, c: {d:['lol',"hi",{a:""},],e:{}${dummyPattern0}${dummyPattern1}  ${dummyPattern0}${dummyPattern0}}}${dummyPattern0})`,
null));
console.log(JSON.stringify(json, null, 2));
