"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoAccessControlFeatureAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var NoAccessControlFeatureAbi;
exports.NoAccessControlFeatureAbi = NoAccessControlFeatureAbi;
exports.NoAccessControlFeatureAbi = NoAccessControlFeatureAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'NoAccessControlFeature.abi')).toString())); };
