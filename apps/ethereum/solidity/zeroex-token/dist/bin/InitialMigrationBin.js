"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialMigrationBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var InitialMigrationBin;
exports.InitialMigrationBin = InitialMigrationBin;
exports.InitialMigrationBin = InitialMigrationBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'InitialMigration.bin')).toString()); };
