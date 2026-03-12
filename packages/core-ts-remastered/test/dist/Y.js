"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var sum;
sum = lib_1.$.Y.trampoline(lib_1.$.Y.Gen_cps(function (sum, _a) {
    var n = _a[0], _b = _a[1], acc = _b === void 0 ? 0 : _b, _c = _a[2], cont = _c === void 0 ? (function (_) { return _; }) : _c;
    return (n == 0 ?
        cont(0 + acc) :
        sum(n - 1, n + acc, cont));
}));
sum = lib_1.$.Y.trampoline(lib_1.$.Y.Gen_cps(function (sum, _a) {
    var n = _a[0], _b = _a[1], acc = _b === void 0 ? 0 : _b, _c = _a[2], cont = _c === void 0 ? (function (_) { return _; }) : _c;
    return (n == 0 ?
        cont(0 + acc) :
        sum(n - 1, n + acc, function (acc) { return (sum(0, acc, function (_) { return cont(_); })); }));
}));
var concat1;
concat1 = (function () {
    var concat;
    concat = lib_1.$.Y.trampoline(lib_1.$.Y.Gen_cps(function (concat, _a) {
        var n = _a[0], _b = _a[1], acc = _b === void 0 ? new lib_1.DS.Array.ES6() : _b, _c = _a[2], cont = _c === void 0 ? (function (_) { return _; }) : _c;
        return (n == 0 ?
            cont(acc.concat(new lib_1.DS.Array.ES6([0])).reverse()) :
            concat(n - 1, acc.concat(new lib_1.DS.Array.ES6([n])), cont));
    }));
    return concat;
})();
concat1 = (function () {
    var concat;
    concat = lib_1.$.Y.trampoline(lib_1.$.Y.Gen_cps(function (concat, _a) {
        var n = _a[0], _b = _a[1], i = _b === void 0 ? 0 : _b, _c = _a[2], acc = _c === void 0 ? new lib_1.DS.Array.ES6() : _c, _d = _a[3], cont = _d === void 0 ? (function (_) { return _; }) : _d;
        return (n < i ?
            cont(acc) :
            concat(n, i + 1, acc.concat(new lib_1.DS.Array.ES6([i])), cont));
    }));
    return concat;
})();
var concat2;
concat2 = (function () {
    var concat;
    concat = lib_1.$.Y.trampoline(lib_1.$.Y.Gen_cps(function (concat, _a) {
        var n = _a[0], _b = _a[1], i = _b === void 0 ? 0 : _b, _c = _a[2], acc = _c === void 0 ? { l: new lib_1.DS.Array.ES6(), r: new lib_1.DS.Array.ES6() } : _c, _d = _a[3], cont = _d === void 0 ? (function (_) { return _; }) : _d;
        if (n < i) {
            return 0 ||
                cont(acc);
        }
        else {
            if (i % 2 == 0) {
                acc.l.push(i);
                return 0 ||
                    concat(n, i + 1, acc, function (acc) { return (concat(n, i + 2, acc, cont)); });
            }
            else {
                acc.r.push(i);
                return 0 ||
                    concat(n, i + 1, acc, function (acc) { return (concat(n, i + 2, acc, cont)); });
            }
        }
    }));
    return concat;
})();
concat2 = (function () {
    var concat;
    concat = lib_1.$.Y.trampoline(lib_1.$.Y.Gen_cps(function (concat, _a) {
        var n = _a[0], _b = _a[1], i = _b === void 0 ? 0 : _b, _c = _a[2], acc = _c === void 0 ? { l: new lib_1.DS.Array.ES6(), r: new lib_1.DS.Array.ES6() } : _c, _d = _a[3], cont = _d === void 0 ? (function (_) { return _; }) : _d, _e = _a[4], brk = _e === void 0 ? false : _e;
        if (brk)
            return 0 ||
                cont(acc);
        if (n < i) {
            return 0 ||
                concat(n, i, acc, cont, true);
        }
        else {
            if (i % 2 == 0) {
                acc.l.push(i);
                return 0 ||
                    concat(n, i + 1, acc, function (acc) { return (concat(n, i + 2, acc, cont)); });
            }
            else {
                acc.r.push(i);
                return 0 ||
                    concat(n, i + 1, acc, function (acc) { return (concat(n, i + 2, acc, cont)); });
            }
        }
    }));
    return concat;
})();
var fn = (function (fns) {
    return 0 ||
        (function (tag) { return fns[tag](); });
})({
    sum: function () {
        console.log(sum(1e6));
    },
    concat2: function () {
        for (var n = 0; n ^ 22; n++) {
            var _a = concat2(n), l = _a.l, r = _a.r;
            console.log({
                n: n,
                l: l.Array('_')('array').length,
                r: r.Array('_')('array').length,
            });
        }
    },
});
fn('concat2');
