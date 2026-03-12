"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STFactoryAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var STFactoryAbi;
exports.STFactoryAbi = STFactoryAbi;
exports.STFactoryAbi = STFactoryAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'STFactory.abi')).toString())); };
