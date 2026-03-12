"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IZeroExAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var IZeroExAbi;
exports.IZeroExAbi = IZeroExAbi;
exports.IZeroExAbi = IZeroExAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'IZeroEx.abi')).toString())); };
