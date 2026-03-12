"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeatureRegistryAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var FeatureRegistryAbi;
exports.FeatureRegistryAbi = FeatureRegistryAbi;
exports.FeatureRegistryAbi = FeatureRegistryAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'FeatureRegistry.abi')).toString())); };
