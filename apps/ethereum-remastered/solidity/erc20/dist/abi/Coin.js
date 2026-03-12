"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoinAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var CoinAbi;
exports.CoinAbi = CoinAbi;
exports.CoinAbi = CoinAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'Coin.abi')).toString())); };
