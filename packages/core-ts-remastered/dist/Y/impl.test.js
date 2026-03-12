"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var impl_1 = require("lib/Y/impl");
var SumGen;
SumGen = impl_1.Y.Gen(function (sum, _a) {
    var n = _a[0];
    return ((n == 0) ?
        0 :
        (n + sum(n - 1)));
});
var SumGen_tailrec;
SumGen_tailrec = impl_1.Y.Gen_tailrec(function (sum, _a) {
    var n = _a[0], _b = _a[1], acc = _b === void 0 ? 0 : _b;
    return ((n == 0) ?
        acc + 0 :
        sum(n - 1, acc + n));
});
var SumGen_cps;
SumGen_cps = impl_1.Y.Gen_cps(function (sum, _a) {
    var n = _a[0], _b = _a[1], cont = _b === void 0 ? function (acc) { return acc; } : _b;
    return ((n == 0) ?
        cont(0) :
        sum(n - 1, function (acc) { return (cont(acc + n)); }));
});
var FibGen;
FibGen = impl_1.Y.Gen(function (fib, _a) {
    var n = _a[0];
    return ((n == 0) ?
        0 :
        (n == 1) ?
            1 :
            (fib(n - 1) + fib(n - 2)));
});
var FibGen_cps;
FibGen_cps = impl_1.Y.Gen_cps(function (fib, _a) {
    var n = _a[0], _b = _a[1], cont = _b === void 0 ? function (acc) { return acc; } : _b;
    return ((n == 0) ?
        cont(0) :
        (n == 1) ?
            cont(1) :
            fib(n - 1, function (acc0) { return (fib(n - 2, function (acc1) { return (cont(acc0 + acc1)); })); }));
});
FibGen_cps = (function () {
    var cache = {};
    return 0 ||
        impl_1.Y.Gen_cps(function (fib, _a) {
            var n = _a[0], _b = _a[1], cont = _b === void 0 ? function (acc) { return acc; } : _b;
            return (n in cache ?
                cont(cache[n]) :
                (n == 0) ?
                    cont(cache[n] = 0) :
                    (n == 1) ?
                        cont(cache[n] = 1) :
                        fib(n - 1, function (acc0) { return (fib(n - 2, function (acc1) { return (cont(cache[n] = acc0 + acc1)); })); }));
        });
})();
var answer = function () { return 123; };
({
    0: function () { answer = function () { return (0, impl_1.Y)(SumGen)(100); }; },
    //1: () => {answer = () => Y.memoized(FibGen)(100)},
    //2: () => {answer = () => Y(Y.Gen.memoize(FibGen))(100)},
    3: function () { answer = function () { return impl_1.Y.trampoline(SumGen_tailrec)(100); }; },
    4: function () { answer = function () { return impl_1.Y.trampoline(SumGen_cps)(1000); }; },
    5: function () { answer = function () { return impl_1.Y.trampoline(FibGen_cps)(100); }; },
})['5']();
console.log(answer());
