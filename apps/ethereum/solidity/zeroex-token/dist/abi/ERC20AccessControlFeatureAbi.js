"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC20AccessControlFeatureAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC20AccessControlFeatureAbi;
exports.ERC20AccessControlFeatureAbi = ERC20AccessControlFeatureAbi;
exports.ERC20AccessControlFeatureAbi = ERC20AccessControlFeatureAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'ERC20AccessControlFeature.abi')).toString())); };
