"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoinBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var CoinBin;
exports.CoinBin = CoinBin;
exports.CoinBin = CoinBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'Coin.bin')).toString()); };
