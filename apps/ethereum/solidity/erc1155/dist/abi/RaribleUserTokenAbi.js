"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RaribleUserTokenAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var RaribleUserTokenAbi;
exports.RaribleUserTokenAbi = RaribleUserTokenAbi;
exports.RaribleUserTokenAbi = RaribleUserTokenAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'RaribleUserToken.abi')).toString())); };
