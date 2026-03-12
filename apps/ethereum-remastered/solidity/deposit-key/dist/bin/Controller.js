"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControllerBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ControllerBin;
exports.ControllerBin = ControllerBin;
exports.ControllerBin = ControllerBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'Controller.bin')).toString()); };
