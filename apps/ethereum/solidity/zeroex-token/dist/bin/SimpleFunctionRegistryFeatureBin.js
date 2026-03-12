"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleFunctionRegistryFeatureBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SimpleFunctionRegistryFeatureBin;
exports.SimpleFunctionRegistryFeatureBin = SimpleFunctionRegistryFeatureBin;
exports.SimpleFunctionRegistryFeatureBin = SimpleFunctionRegistryFeatureBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'SimpleFunctionRegistryFeature.bin')).toString()); };
