"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC1820RegistryAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC1820RegistryAbi;
exports.ERC1820RegistryAbi = ERC1820RegistryAbi;
exports.ERC1820RegistryAbi = ERC1820RegistryAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'ERC1820Registry.abi')).toString())); };
