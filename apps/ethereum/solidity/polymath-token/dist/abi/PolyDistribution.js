"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolyDistributionAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var PolyDistributionAbi;
exports.PolyDistributionAbi = PolyDistributionAbi;
exports.PolyDistributionAbi = PolyDistributionAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'PolyDistribution.abi')).toString())); };
