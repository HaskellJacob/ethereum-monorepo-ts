"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeatureRegistryBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var FeatureRegistryBin;
exports.FeatureRegistryBin = FeatureRegistryBin;
exports.FeatureRegistryBin = FeatureRegistryBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'FeatureRegistry.bin')).toString()); };
