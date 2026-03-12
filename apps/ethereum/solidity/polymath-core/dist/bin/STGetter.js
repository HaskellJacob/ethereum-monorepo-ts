"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STGetterBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var STGetterBin;
exports.STGetterBin = STGetterBin;
exports.STGetterBin = STGetterBin = function (remappings) {
    var bytecode = fs.readFileSync(path.join(common_1.folderpathBin, 'STGetter.bin')).toString();
    bytecode = bytecode.split('\r\n')[0];
    for (var k in remappings) {
        var v = remappings[k];
        bytecode = bytecode.split(k).join(v);
    }
    return bytecode;
};
