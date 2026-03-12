"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cctTokenAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var cctTokenAbi;
exports.cctTokenAbi = cctTokenAbi;
exports.cctTokenAbi = cctTokenAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'cctToken.abi')).toString())); };
