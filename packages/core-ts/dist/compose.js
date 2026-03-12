"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$compose = void 0;
var common_1 = require("lib/common");
function $compose() {
    var fns = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        fns[_i] = arguments[_i];
    }
    var fn = function (_) { return _; };
    var _loop_1 = function (i) {
        fn = (0, common_1.$applyL)(fn)(function (fn) { return (function (_) { return fns[i](fn(_)); }); });
    };
    for (var i = fns.length - 1; !(i < 0); i--) {
        _loop_1(i);
    }
    return fn;
}
exports.$compose = $compose;
