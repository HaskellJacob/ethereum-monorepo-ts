"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneralTransferManagerAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var GeneralTransferManagerAbi;
exports.GeneralTransferManagerAbi = GeneralTransferManagerAbi;
exports.GeneralTransferManagerAbi = GeneralTransferManagerAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'GeneralTransferManager.abi')).toString())); };
