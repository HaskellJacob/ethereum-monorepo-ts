"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IERC20MetadataBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var IERC20MetadataBin;
exports.IERC20MetadataBin = IERC20MetadataBin;
exports.IERC20MetadataBin = IERC20MetadataBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'IERC20Metadata.bin')).toString()); };
