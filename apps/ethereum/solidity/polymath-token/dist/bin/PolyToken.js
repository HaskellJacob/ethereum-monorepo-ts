"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolyTokenBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var PolyTokenBin;
exports.PolyTokenBin = PolyTokenBin;
exports.PolyTokenBin = PolyTokenBin = function (remappings) {
    var bytecode = fs.readFileSync(path.join(common_1.folderpathBin, 'PolyToken.bin')).toString();
    bytecode = bytecode.split('\n')[0];
    for (var k in remappings) {
        var v = remappings[k];
        bytecode = bytecode.split(k).join(v);
    }
    return bytecode;
};
