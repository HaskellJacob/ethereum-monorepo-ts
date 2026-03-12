"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC20AccessControlFeatureBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC20AccessControlFeatureBin;
exports.ERC20AccessControlFeatureBin = ERC20AccessControlFeatureBin;
exports.ERC20AccessControlFeatureBin = ERC20AccessControlFeatureBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'ERC20AccessControlFeature.bin')).toString()); };
