"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var index_1 = require("lib/Iterator/index");
var Promise_1 = require("lib/data-structure/Promise");
var SumIterator;
SumIterator = index_1.Iterator.Generator(function (SumIterator) { return function (n, i, acc, cont, brk) {
    if (i === void 0) { i = 0; }
    if (acc === void 0) { acc = 0; }
    if (cont === void 0) { cont = function (_) { return _; }; }
    if (brk === void 0) { brk = false; }
    return ((brk) ?
        new index_1.Iterator.ES6(function () { return cont(acc); }, acc).skip() :
        (n < i) ?
            new index_1.Iterator.ES6(function () { return SumIterator(n, i, acc, cont, true); }, acc).skip() :
            new index_1.Iterator.ES6(function () { return SumIterator(n, i + 1, acc + i, cont); }, acc + i));
}; });
new Promise_1.Promise.ES6(function (resolve, reject) {
    SumIterator(10).end({
        resolve: resolve,
        reject: reject,
        onNext: function (next, reject, value) {
            console.log('-------------');
            console.log({ value: value });
            new Promise_1.Promise.ES6(function (r) { return setTimeout(r, 1e2); })
                .then(next, reject);
        },
        onResolve: function (resolve, reject, value) {
            console.log({ resolved: value });
            resolve();
        }
    });
})
    .then(function (thunk) { return console.log({ thunk: thunk }); })
    .catch(console.error);
