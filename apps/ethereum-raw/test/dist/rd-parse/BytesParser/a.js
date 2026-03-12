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
var Rule_1 = require("lib/rd-parse/BytesParser/Rule");
var hex = __importStar(require("lib/util/hex"));
var Optional = Rule_1.Rule.Optional, Any = Rule_1.Rule.Any, All = Rule_1.Rule.All, Capture = Rule_1.Rule.Capture, Before = Rule_1.Rule.Before, After = Rule_1.Rule.After, Plus = Rule_1.Rule.Plus, Star = Rule_1.Rule.Star, Ignore = Rule_1.Rule.Ignore, GlobalIgnore = Rule_1.Rule.GlobalIgnore, Constant = Rule_1.Rule.Constant;
//let data = hex.decode(fs.readFileSync('ctor-args-0.txt', 'utf8').split('\n').map(_ => _.trim()).join(''));
var bytes = hex.decode('01ff00ab');
var parsed = (Rule_1.Rule.parse(Capture(All(Constant(hex.decode('01ff')), Constant(hex.decode('0x00')), Constant(hex.decode('ab'))), function (bytes) { return bytes; }), bytes, null));
console.log(hex.encode(parsed));
