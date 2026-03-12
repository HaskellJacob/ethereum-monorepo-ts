"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GreenXPlatformTokenBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var GreenXPlatformTokenBin;
exports.GreenXPlatformTokenBin = GreenXPlatformTokenBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'GreenXPlatformToken.bin')).toString()); };
