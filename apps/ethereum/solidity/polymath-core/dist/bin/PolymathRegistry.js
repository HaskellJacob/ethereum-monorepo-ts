"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolymathRegistryBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var PolymathRegistryBin;
exports.PolymathRegistryBin = PolymathRegistryBin;
exports.PolymathRegistryBin = PolymathRegistryBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'PolymathRegistry.bin')).toString()); };
