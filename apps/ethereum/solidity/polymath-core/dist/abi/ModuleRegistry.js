"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleRegistryAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ModuleRegistryAbi;
exports.ModuleRegistryAbi = ModuleRegistryAbi;
exports.ModuleRegistryAbi = ModuleRegistryAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'ModuleRegistry.abi')).toString())); };
