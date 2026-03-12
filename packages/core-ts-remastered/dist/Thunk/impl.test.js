"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var impl_1 = require("lib/Thunk/impl");
var SumThunk;
SumThunk = impl_1.Thunk.Generator(function (SumThunk) { return function (n, i, acc, cont, brk) {
    if (i === void 0) { i = 0; }
    if (acc === void 0) { acc = 0; }
    if (cont === void 0) { cont = function (_) { return _; }; }
    if (brk === void 0) { brk = false; }
    return ((brk) ?
        new impl_1.Thunk.ES6(function () { return cont(acc); }) :
        (n < i) ?
            new impl_1.Thunk.ES6(function () { return SumThunk(n, i, acc, cont, true); }) :
            (console.log({ i: i, acc: acc + i }),
                new impl_1.Thunk.ES6(function () { return SumThunk(n, i + 1, acc + i, cont); })));
}; });
new Promise(function (resolve, reject) {
    SumThunk(100).end({
        resolve: resolve,
        reject: reject,
        onNext: function (next, reject) {
            console.log('-------------');
            new Promise(function (r) { return setTimeout(r, 1e2); })
                .then(next, reject);
        },
        onResolve: function (resolve, reject, value) {
            console.log({ value: value });
            resolve();
        }
    });
})
    .then(function (thunk) { return console.log({ thunk: thunk }); })
    .catch(console.error);
