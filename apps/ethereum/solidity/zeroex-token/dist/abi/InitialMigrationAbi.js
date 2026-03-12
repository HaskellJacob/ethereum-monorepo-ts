"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialMigrationAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var InitialMigrationAbi;
exports.InitialMigrationAbi = InitialMigrationAbi;
exports.InitialMigrationAbi = InitialMigrationAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'InitialMigration.abi')).toString())); };
