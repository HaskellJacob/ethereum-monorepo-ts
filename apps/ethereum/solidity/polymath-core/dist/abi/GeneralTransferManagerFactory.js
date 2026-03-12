"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneralTransferManagerFactoryAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var GeneralTransferManagerFactoryAbi;
exports.GeneralTransferManagerFactoryAbi = GeneralTransferManagerFactoryAbi;
exports.GeneralTransferManagerFactoryAbi = GeneralTransferManagerFactoryAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'GeneralTransferManagerFactory.abi')).toString())); };
