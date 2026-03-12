"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminUpgradeabilityProxyAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var AdminUpgradeabilityProxyAbi;
exports.AdminUpgradeabilityProxyAbi = AdminUpgradeabilityProxyAbi;
exports.AdminUpgradeabilityProxyAbi = AdminUpgradeabilityProxyAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'AdminUpgradeabilityProxy.abi')).toString())); };
