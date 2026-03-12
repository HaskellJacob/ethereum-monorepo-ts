"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STBUAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var STBUAbi;
exports.STBUAbi = STBUAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'STBU.abi')).toString())); };
