"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityTokenAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SecurityTokenAbi;
exports.SecurityTokenAbi = SecurityTokenAbi;
exports.SecurityTokenAbi = SecurityTokenAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'SecurityToken.abi')).toString())); };
