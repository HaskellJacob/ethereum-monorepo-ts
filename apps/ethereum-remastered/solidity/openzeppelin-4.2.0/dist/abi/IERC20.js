"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IERC20Abi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var IERC20Abi;
exports.IERC20Abi = IERC20Abi;
exports.IERC20Abi = IERC20Abi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'IERC20.abi')).toString())); };
