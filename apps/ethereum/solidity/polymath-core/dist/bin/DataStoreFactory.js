"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataStoreFactoryBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var DataStoreFactoryBin;
exports.DataStoreFactoryBin = DataStoreFactoryBin;
exports.DataStoreFactoryBin = DataStoreFactoryBin = function (remappings) {
    var bytecode = fs.readFileSync(path.join(common_1.folderpathBin, 'DataStoreFactory.bin')).toString();
    bytecode = bytecode.split('\n')[0];
    for (var k in remappings) {
        var v = remappings[k];
        bytecode = bytecode.split(k).join(v);
    }
    return bytecode;
};
