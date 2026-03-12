"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataStoreAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var DataStoreAbi;
exports.DataStoreAbi = DataStoreAbi;
exports.DataStoreAbi = DataStoreAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'DataStore.abi')).toString())); };
