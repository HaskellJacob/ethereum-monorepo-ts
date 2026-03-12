"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityTokenRegistryAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SecurityTokenRegistryAbi;
exports.SecurityTokenRegistryAbi = SecurityTokenRegistryAbi;
exports.SecurityTokenRegistryAbi = SecurityTokenRegistryAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'SecurityTokenRegistry.abi')).toString())); };
