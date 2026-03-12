"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC1400Abi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC1400Abi;
exports.ERC1400Abi = ERC1400Abi;
exports.ERC1400Abi = ERC1400Abi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'ERC1400.abi')).toString())); };
