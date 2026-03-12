"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Y_ = exports.Y = void 0;
var core_1 = require("@packages/core");
var Y;
exports.Y = Y;
exports.Y = Y = function (gen) {
    var xx;
    return 0 ||
        (function (x) { return x(x); })(core_1.$.create(function (x) { return (xx = (function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return x(x).apply(void 0, as);
        }),
            gen(xx)); }));
};
var Y_;
exports.Y_ = Y_;
exports.Y_ = Y_ = function (gen) {
    var xx;
    return 0 ||
        (function (x) { return x(x, 0); })(core_1.$.create(function (x, i) { return (xx = (function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return x(x, i + 1).apply(void 0, as);
        }),
            gen(xx, i)); }));
};
