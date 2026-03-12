"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminUpgradeabilityProxyBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var AdminUpgradeabilityProxyBin;
exports.AdminUpgradeabilityProxyBin = AdminUpgradeabilityProxyBin;
exports.AdminUpgradeabilityProxyBin = AdminUpgradeabilityProxyBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'AdminUpgradeabilityProxy.bin')).toString()); };
