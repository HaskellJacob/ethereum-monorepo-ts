"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var proto_1 = require("lib/Y/proto");
var SumGen;
SumGen = (0, proto_1.Gen_)(function (sum, _a) {
    var n = _a[0];
    return ((n == 0) ?
        0 :
        (n + sum(n - 1)));
});
var SumGen_tailrec;
SumGen_tailrec = (0, proto_1.Gen_tailrec_)(function (sum, _a) {
    var n = _a[0], _b = _a[1], acc = _b === void 0 ? 0 : _b;
    return ((n == 0) ?
        acc + 0 :
        sum(n - 1, acc + n));
});
var SumGen_cps;
SumGen_cps = (0, proto_1.Gen_cps_)(function (sum, _a) {
    var n = _a[0], _b = _a[1], cont = _b === void 0 ? function (acc) { return acc; } : _b;
    return ((n == 0) ?
        cont(0) :
        sum(n - 1, function (acc) { return (cont(acc + n)); }));
});
var FibGen;
FibGen = (0, proto_1.Gen_)(function (fib, _a) {
    var n = _a[0];
    return ((n == 0) ?
        0 :
        (n == 1) ?
            1 :
            (fib(n - 1) + fib(n - 2)));
});
var FibGen_cps;
FibGen_cps = (0, proto_1.Gen_cps_)(function (fib, _a) {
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
        (0, proto_1.Gen_cps_)(function (fib, _a) {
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
var FibGen_cps_0;
FibGen_cps_0 = (0, proto_1.Gen_cps_)(function (fib, _a) {
    var cached = _a[0], n = _a[1], _b = _a[2], cont = _b === void 0 ? function (acc) { return acc; } : _b;
    var _c = cached(n), exists = _c[0], v = _c[1];
    return 0 ||
        exists ?
        cont(v) :
        (n == 0) ?
            cont(cached(n, 0)[1]) :
            (n == 1) ?
                cont(cached(n, 1)[1]) :
                fib(cached, n - 1, function (acc0) { return (fib(cached, n - 2, function (acc1) { return (cont(cached(n, acc0 + acc1)[1])); })); });
});
var answer = function () { return 123; };
({
    0: function () { answer = function () { return (0, proto_1.Y)(SumGen)(100); }; },
    1: function () { answer = function () { return (0, proto_1.Y_memoized)(FibGen)(100); }; },
    2: function () { answer = function () { return (0, proto_1.Y)(proto_1.Gen.memoize(FibGen))(100); }; },
    3: function () { answer = function () { return (0, proto_1.Y_trampoline)(SumGen_tailrec)(100); }; },
    4: function () { answer = function () { return (0, proto_1.Y_trampoline)(SumGen_cps)(1000); }; },
    5: function () { answer = function () { return (0, proto_1.Y_trampoline)(FibGen_cps)(100); }; },
    6: function () { answer = function () { return (0, proto_1.Y_trampoline)(proto_1.Gen.memoize_cps(FibGen_cps_0))(function (k, v) {
        if (v === void 0) { v = -1; }
        return [false, v];
    }, 100); }; },
})['1']();
console.log(answer());
