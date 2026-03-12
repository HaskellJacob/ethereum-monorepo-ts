"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KVPMegaERC20Abi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var KVPMegaERC20Abi;
exports.KVPMegaERC20Abi = KVPMegaERC20Abi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'KVPMegaERC20.abi')).toString())); };
