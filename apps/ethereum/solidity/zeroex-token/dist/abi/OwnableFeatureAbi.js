"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnableFeatureAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var OwnableFeatureAbi;
exports.OwnableFeatureAbi = OwnableFeatureAbi;
exports.OwnableFeatureAbi = OwnableFeatureAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'OwnableFeature.abi')).toString())); };
