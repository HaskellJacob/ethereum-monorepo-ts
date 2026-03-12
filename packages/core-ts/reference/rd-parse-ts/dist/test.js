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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var parser_1 = require("./parser");
var json_grammar_1 = __importDefault(require("./json-grammar"));
var AST = __importStar(require("./json-ast"));
var parseGrammar = (0, parser_1.parse)(json_grammar_1.default);
var parser = new parser_1.Parser(json_grammar_1.default);
var ast = parser.parse("\ndummytag\n{\n  a: [\n    1,3, \n    [dummytag\n      \"run1\", 'run0', \n      {\n        \"spread\": 1,\n        ...{run2: 'yo',run3: [1, \"str\"]},\n        ['ddd',\"eer\"]: 2,\n        dummytagh: 3\n      }, \n      {dd: {ee: [...[1, 3, 5],4, 'less']}}, \n      [null, true], \n      4\n    ], \n    5\n  ], b: dummytag{\n    c: [...[{d: 123}]]\n  }\n} \n");
var obj = AST.parse(ast);
console.log(JSON.stringify(obj, null, 2));
console.log(JSON.stringify(ast, null, 2));
