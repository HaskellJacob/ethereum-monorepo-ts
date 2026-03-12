"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityTokenRegistryBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SecurityTokenRegistryBin;
exports.SecurityTokenRegistryBin = SecurityTokenRegistryBin;
exports.SecurityTokenRegistryBin = SecurityTokenRegistryBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'SecurityTokenRegistry.bin')).toString()); };
