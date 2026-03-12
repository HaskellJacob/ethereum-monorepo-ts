"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZeroExBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ZeroExBin;
exports.ZeroExBin = ZeroExBin;
exports.ZeroExBin = ZeroExBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'ZeroEx_.bin')).toString()); };
