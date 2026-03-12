"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControllerAbi = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ControllerAbi;
exports.ControllerAbi = ControllerAbi;
exports.ControllerAbi = ControllerAbi = function () { return (JSON.parse(fs.readFileSync(path.join(common_1.folderpathAbi, 'Controller.abi')).toString())); };
