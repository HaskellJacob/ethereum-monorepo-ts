"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KVPMegaERC20Bin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var KVPMegaERC20Bin;
exports.KVPMegaERC20Bin = KVPMegaERC20Bin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'KVPMegaERC20.bin')).toString()); };
