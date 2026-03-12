"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IERC20MetadataAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var IERC20MetadataAbi;
exports.IERC20MetadataAbi = IERC20MetadataAbi;
exports.IERC20MetadataAbi = IERC20MetadataAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'IERC20Metadata.abi')).toString())); };
