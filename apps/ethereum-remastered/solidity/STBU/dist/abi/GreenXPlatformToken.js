"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GreenXPlatformTokenAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var GreenXPlatformTokenAbi;
exports.GreenXPlatformTokenAbi = GreenXPlatformTokenAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'GreenXPlatformToken.abi')).toString())); };
