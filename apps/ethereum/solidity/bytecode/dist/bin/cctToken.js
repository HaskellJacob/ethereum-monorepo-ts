"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cctTokenBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var cctTokenBin;
exports.cctTokenBin = cctTokenBin;
exports.cctTokenBin = cctTokenBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'cctToken.bin')).toString()); };
