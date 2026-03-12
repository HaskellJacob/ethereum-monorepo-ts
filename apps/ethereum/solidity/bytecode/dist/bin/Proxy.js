"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProxyBin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var ProxyBin;
exports.ProxyBin = ProxyBin;
exports.ProxyBin = ProxyBin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'Proxy.bin')).toString()); };
