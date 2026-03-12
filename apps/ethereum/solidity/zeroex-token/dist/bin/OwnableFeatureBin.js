"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnableFeatureBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var OwnableFeatureBin;
exports.OwnableFeatureBin = OwnableFeatureBin;
exports.OwnableFeatureBin = OwnableFeatureBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'OwnableFeature.bin')).toString()); };
