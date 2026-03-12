"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Optional = void 0;
var Union_1 = require("@jacob-haskell-curry/core/type-guard/Union");
var Undefined_1 = require("@jacob-haskell-curry/core/type-guard/Undefined");
var Rename_1 = require("@jacob-haskell-curry/core/type-guard/Rename");
var Optional = (function (guard) {
    return (0, Rename_1.Rename)("Optional(".concat(guard.tag, ")"), function (depth) { return ['Optional', [guard.fullTag(depth + 1)]]; })((0, Union_1.Union)((0, Undefined_1.Undefined)(), guard))
        .own(guard);
});
exports.Optional = Optional;
exports.default = Optional;
