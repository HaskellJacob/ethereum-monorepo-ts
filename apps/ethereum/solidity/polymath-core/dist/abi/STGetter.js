"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STGetterAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var STGetterAbi;
exports.STGetterAbi = STGetterAbi;
exports.STGetterAbi = STGetterAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'STGetter.abi')).toString())); };
