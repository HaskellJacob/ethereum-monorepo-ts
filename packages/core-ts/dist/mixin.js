"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$Mixin = void 0;
var class_1 = require("lib/class");
var $Mixin = /** @class */ (function () {
    function $Mixin($class, enhance$class) {
        if (enhance$class === void 0) { enhance$class = function (_) { return _; }; }
        return function ($superClass) {
            return class_1.$Class.mixin($superClass)(enhance$class($class));
        };
    }
    return $Mixin;
}());
exports.$Mixin = $Mixin;
