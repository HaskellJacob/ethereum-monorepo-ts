"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolyTokenAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var PolyTokenAbi;
exports.PolyTokenAbi = PolyTokenAbi;
exports.PolyTokenAbi = PolyTokenAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'PolyToken.abi')).toString())); };
