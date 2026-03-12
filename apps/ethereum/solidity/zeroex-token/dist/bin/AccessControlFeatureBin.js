"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessControlFeatureBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var AccessControlFeatureBin;
exports.AccessControlFeatureBin = AccessControlFeatureBin;
exports.AccessControlFeatureBin = AccessControlFeatureBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'AccessControlFeature.bin')).toString()); };
