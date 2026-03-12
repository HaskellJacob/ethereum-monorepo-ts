"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Any = void 0;
var Any;
exports.Any = Any = (function (Middleware) {
    return function () {
        var middlewares = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            middlewares[_i] = arguments[_i];
        }
        return new Middleware(function (store, resolve, reject) {
            ;
            (function loop(i, reasons) {
                if (i === void 0) { i = 0; }
                if (reasons === void 0) { reasons = []; }
                if (i < middlewares.length) {
                    var fn = middlewares[i].fn;
                    try {
                        fn(store, resolve, function (reason) { return loop(i + 1, (reasons.push(reason), reasons)); });
                    }
                    catch (reason) {
                        reject([reason]);
                    }
                }
                else {
                    reject(reasons);
                }
            })();
        });
    };
});
