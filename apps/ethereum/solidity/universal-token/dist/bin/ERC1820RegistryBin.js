"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC1820RegistryBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC1820RegistryBin;
exports.ERC1820RegistryBin = ERC1820RegistryBin;
exports.ERC1820RegistryBin = ERC1820RegistryBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'ERC1820Registry.bin')).toString()); };
