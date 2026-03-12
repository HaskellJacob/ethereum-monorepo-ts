"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProxyAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ProxyAbi;
exports.ProxyAbi = ProxyAbi;
exports.ProxyAbi = ProxyAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'Proxy.abi')).toString())); };
