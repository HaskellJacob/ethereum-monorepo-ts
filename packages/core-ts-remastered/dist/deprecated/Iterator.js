"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iterator = void 0;
var $ = __importStar(require("lib/$0"));
var IteratorInternalKeys = {
    thunk: Symbol(),
    value: Symbol(),
    shouldSkip: Symbol(),
};
var _ = IteratorInternalKeys;
var Iterator = /** @class */ (function () {
    function Iterator(thunk, value, opts) {
        if (opts === void 0) { opts = {
            noop: false,
        }; }
        var _this = this;
        this.noop = (function () {
            return _this[_.shouldSkip];
        });
        this.transplant = (function (next) {
            _this[_.thunk] = next[_.thunk];
            _this[_.value] = next[_.value];
            _this[_.shouldSkip] = next[_.shouldSkip];
        });
        this.value = (function () {
            if (_this[_.shouldSkip]) {
                var next = _this.next();
                if (next instanceof Iterator) {
                    _this.transplant(next);
                }
                else {
                    return next;
                }
            }
            return _this[_.value];
        });
        this.begin = (function () {
            return _this;
        });
        this.evaluate = (function () {
            var thunk = _this[_.thunk]();
            while (thunk instanceof Iterator && thunk[_.shouldSkip]) {
                thunk = thunk[_.thunk]();
            }
            return thunk;
        });
        this.evaluateAll = (function (resolve, reject, onNext, onResolve) {
            var thunk = _this.begin();
            ;
            (function loop() {
                try {
                    if (thunk instanceof Iterator) {
                        var value = thunk.value();
                        thunk = thunk.next();
                        onNext(loop, value, reject);
                    }
                    else {
                        $.applyL(thunk)(function (thunk) {
                            onResolve(function () { return resolve(thunk); }, thunk, reject);
                        });
                    }
                }
                catch (err) {
                    reject(err);
                }
            })();
        });
        this.next = this.evaluate;
        this.end = this.evaluateAll;
        this[_.thunk] = thunk;
        this[_.value] = value;
        this[_.shouldSkip] = opts.noop;
    }
    _.thunk, _.value, _.shouldSkip;
    Iterator.Y = (function (Gen) {
        return $.Y(Gen);
    });
    Iterator.cont = (function (acc) {
        return acc;
    });
    return Iterator;
}());
exports.Iterator = Iterator;
var SumThunk = Iterator.Y(function (SumThunk) { return function (n, i, acc, cont, brk) {
    if (i === void 0) { i = 0; }
    if (acc === void 0) { acc = 0; }
    if (cont === void 0) { cont = function (_) { return _; }; }
    if (brk === void 0) { brk = false; }
    return ((brk) ?
        new Iterator(function () { return cont(acc); }, acc, { noop: true }) :
        (n < i) ?
            new Iterator(function () { return SumThunk(n, i, acc, cont, true); }, acc, { noop: true }) :
            new Iterator(function () { return SumThunk(n, i + 1, acc + i, cont); }, acc + i));
}; });
function test_0() {
    new Promise(function (resolve, reject) {
        ;
        (function loop(thunk) {
            if (thunk === void 0) { thunk = SumThunk(100).begin(); }
            try {
                if (thunk instanceof Iterator) {
                    console.log('-------------');
                    console.log({ value: thunk.value });
                    thunk = thunk.next();
                    new Promise(function (r) { return setTimeout(r, 1e2); })
                        .then(function () { return loop(thunk); }, reject);
                }
                else {
                    resolve(thunk);
                }
            }
            catch (err) {
                reject(err);
            }
        })();
    })
        .then(function (thunk) { return console.log({ thunk: thunk }); })
        .catch(console.error);
}
function test_1() {
    new Promise(function (resolve, reject) {
        SumThunk(10).end(resolve, reject, function (next, value, reject) {
            console.log('-------------');
            console.log({ value: value });
            new Promise(function (r) { return setTimeout(r, 1e2); })
                .then(next, reject);
        }, function (resolve, value, reject) {
            console.log({ resolved: value });
            resolve();
        });
    })
        .then(function (thunk) { return console.log({ thunk: thunk }); })
        .catch(console.error);
}
exports.default = Iterator;
