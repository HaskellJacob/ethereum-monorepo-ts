"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleFunctionRegistryFeatureAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SimpleFunctionRegistryFeatureAbi;
exports.SimpleFunctionRegistryFeatureAbi = SimpleFunctionRegistryFeatureAbi;
exports.SimpleFunctionRegistryFeatureAbi = SimpleFunctionRegistryFeatureAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'SimpleFunctionRegistryFeature.abi')).toString())); };
