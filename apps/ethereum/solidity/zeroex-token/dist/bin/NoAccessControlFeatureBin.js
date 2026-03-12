"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoAccessControlFeatureBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var NoAccessControlFeatureBin;
exports.NoAccessControlFeatureBin = NoAccessControlFeatureBin;
exports.NoAccessControlFeatureBin = NoAccessControlFeatureBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'NoAccessControlFeature.bin')).toString()); };
