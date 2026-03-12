"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STBUBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var STBUBin;
exports.STBUBin = STBUBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'STBU.bin')).toString()); };
