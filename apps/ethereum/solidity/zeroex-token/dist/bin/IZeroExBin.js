"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IZeroExBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var IZeroExBin;
exports.IZeroExBin = IZeroExBin;
exports.IZeroExBin = IZeroExBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'IZeroEx.bin')).toString()); };
