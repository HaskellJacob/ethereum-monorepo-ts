"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolyOracleBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var PolyOracleBin;
exports.PolyOracleBin = PolyOracleBin;
exports.PolyOracleBin = PolyOracleBin = function (remappings) {
    var bytecode = fs.readFileSync(path.join(common_1.folderpathBin, 'PolyOracle.bin')).toString();
    bytecode = bytecode.split('\r\n')[0];
    for (var k in remappings) {
        var v = remappings[k];
        bytecode = bytecode.split(k).join(v);
    }
    return bytecode;
};
