"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleERC721Bin = void 0;
var fs = require("fs");
var path = require("path");
var common_1 = require("./common");
var SimpleERC721Bin;
exports.SimpleERC721Bin = SimpleERC721Bin;
exports.SimpleERC721Bin = SimpleERC721Bin = function () { return (fs.readFileSync(path.join(common_1.folderpathBin, 'SimpleERC721.bin')).toString()); };
