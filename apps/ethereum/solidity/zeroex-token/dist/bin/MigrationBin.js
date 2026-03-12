"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MigrationBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var MigrationBin;
exports.MigrationBin = MigrationBin;
exports.MigrationBin = MigrationBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'Migration.bin')).toString()); };
