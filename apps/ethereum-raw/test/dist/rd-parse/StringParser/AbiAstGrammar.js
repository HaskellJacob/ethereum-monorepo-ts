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
var StringParser = __importStar(require("lib/rd-parse/StringParser"));
var Rule = StringParser.Rule, Grammar = StringParser.Grammar;
var Char = Rule.Char, NotChar = Rule.NotChar, EOF = Rule.EOF, Terminator = Rule.Terminator, Optional = Rule.Optional, Any = Rule.Any, All = Rule.All, Capture = Rule.Capture, Before = Rule.Before, After = Rule.After, Plus = Rule.Plus, Star = Rule.Star, Ignore = Rule.Ignore, GlobalIgnore = Rule.GlobalIgnore, Constant = Rule.Constant;
var Space = Plus(Char(" \t\n\r"));
var dummyPattern0 = '_dummytag0_';
var dummyPattern1 = '_dummytag1_';
var DummyTag0 = Plus(Constant(dummyPattern0));
var DummyTag1 = Plus(Constant(dummyPattern1));
var str = "(\n".concat(dummyPattern0).concat(dummyPattern0, "\n  \n(address,bytes)\n)");
var ast = (Rule.parse(GlobalIgnore(Any(Space, DummyTag0, DummyTag1))(All(Char('('), Grammar.AbiAst, Char(')'))), str, //`( {a: "ab\n\bs${dummyPattern0} ",'b':"123"${dummyPattern0}, c: {d:['lol',"hi",{a:""},],e:{}${dummyPattern0}${dummyPattern1}  ${dummyPattern0}${dummyPattern0}}}${dummyPattern0})`,
null));
console.log(JSON.stringify(ast, null, 2));
/*console.log(JSON.stringify({
  //v: Ast.Abi.Json.parse(ast)
}, null, 2))*/ 
