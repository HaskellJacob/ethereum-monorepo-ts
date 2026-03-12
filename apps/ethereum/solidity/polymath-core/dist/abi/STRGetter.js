"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STRGetterAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var STRGetterAbi;
exports.STRGetterAbi = STRGetterAbi;
exports.STRGetterAbi = STRGetterAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'STRGetter.abi')).toString())); };
