"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KSGEMSBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var KSGEMSBin;
exports.KSGEMSBin = KSGEMSBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'KSGEMS.bin')).toString()); };
