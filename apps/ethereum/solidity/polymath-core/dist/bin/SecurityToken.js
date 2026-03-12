"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityTokenBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SecurityTokenBin;
exports.SecurityTokenBin = SecurityTokenBin;
exports.SecurityTokenBin = SecurityTokenBin = function (remappings) {
    var bytecode = fs.readFileSync(path.join(common_1.folderpathBin, 'SecurityToken.bin')).toString();
    bytecode = bytecode.split('\r\n')[0];
    for (var k in remappings) {
        var v = remappings[k];
        bytecode = bytecode.split(k).join(v);
    }
    return bytecode;
};
