"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC20WhitelistableAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC20WhitelistableAbi;
exports.ERC20WhitelistableAbi = ERC20WhitelistableAbi;
exports.ERC20WhitelistableAbi = ERC20WhitelistableAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'ERC20Whitelistable.abi')).toString())); };
