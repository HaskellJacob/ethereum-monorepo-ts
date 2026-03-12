"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC20WhitelistableBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ERC20WhitelistableBin;
exports.ERC20WhitelistableBin = ERC20WhitelistableBin;
exports.ERC20WhitelistableBin = ERC20WhitelistableBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'ERC20Whitelistable.bin')).toString()); };
