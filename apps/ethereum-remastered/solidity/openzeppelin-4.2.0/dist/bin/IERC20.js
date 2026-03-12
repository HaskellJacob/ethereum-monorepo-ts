"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IERC20Bin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var IERC20Bin;
exports.IERC20Bin = IERC20Bin;
exports.IERC20Bin = IERC20Bin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'IERC20.bin')).toString()); };
