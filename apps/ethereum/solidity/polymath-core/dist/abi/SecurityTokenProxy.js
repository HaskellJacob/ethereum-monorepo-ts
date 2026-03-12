"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityTokenProxyAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SecurityTokenProxyAbi;
exports.SecurityTokenProxyAbi = SecurityTokenProxyAbi;
exports.SecurityTokenProxyAbi = SecurityTokenProxyAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'SecurityTokenProxy.abi')).toString())); };
