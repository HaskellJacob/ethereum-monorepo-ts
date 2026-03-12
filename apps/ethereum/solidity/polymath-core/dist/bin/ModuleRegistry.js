"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleRegistryBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ModuleRegistryBin;
exports.ModuleRegistryBin = ModuleRegistryBin;
exports.ModuleRegistryBin = ModuleRegistryBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'ModuleRegistry.bin')).toString()); };
