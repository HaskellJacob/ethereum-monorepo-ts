"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.All = void 0;
var All;
exports.All = All = (function (Middleware) {
    return function () {
        var middlewares = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            middlewares[_i] = arguments[_i];
        }
        return new Middleware(function (store, resolve, reject) {
            ;
            (function loop(i, store) {
                if (i < middlewares.length) {
                    var fn = middlewares[i].fn;
                    try {
                        fn(store, function (store) { return loop(i + 1, store); }, reject);
                    }
                    catch (reason) {
                        reject([reason]);
                    }
                }
                else {
                    resolve(store);
                }
            })(0, store);
        });
    };
});
