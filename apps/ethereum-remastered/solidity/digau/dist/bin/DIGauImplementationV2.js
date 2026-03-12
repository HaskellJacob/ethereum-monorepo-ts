"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DIGauImplementationV2Bin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var DIGauImplementationV2Bin;
exports.DIGauImplementationV2Bin = DIGauImplementationV2Bin;
exports.DIGauImplementationV2Bin = DIGauImplementationV2Bin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'DIGauImplementationV2.bin')).toString()); };
