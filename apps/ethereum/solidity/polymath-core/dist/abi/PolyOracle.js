"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolyOracleAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var PolyOracleAbi;
exports.PolyOracleAbi = PolyOracleAbi;
exports.PolyOracleAbi = PolyOracleAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'PolyOracle.abi')).toString())); };
