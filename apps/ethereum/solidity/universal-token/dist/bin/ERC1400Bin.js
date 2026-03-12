"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC1400Bin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC1400Bin;
exports.ERC1400Bin = ERC1400Bin;
exports.ERC1400Bin = ERC1400Bin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'ERC1400.bin')).toString()); };
