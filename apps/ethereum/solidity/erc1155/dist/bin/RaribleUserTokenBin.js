"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RaribleUserTokenBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var RaribleUserTokenBin;
exports.RaribleUserTokenBin = RaribleUserTokenBin;
exports.RaribleUserTokenBin = RaribleUserTokenBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'RaribleUserToken.bin')).toString()); };
