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
exports.Thunk = void 0;
var $ = __importStar(require("lib/$0"));
var ThunkInternalKeys = {
    thunk: Symbol(),
};
var _ = ThunkInternalKeys;
var Thunk = /** @class */ (function () {
    function Thunk(thunk) {
        var _this = this;
        this.begin = (function () {
            return _this;
        });
        this.evaluate = (function () {
            return _this[_.thunk]();
        });
        this.evaluateAll = (function (resolve, reject, onNext, onResolve) {
            var thunk = _this.begin();
            ;
            (function loop() {
                try {
                    if (thunk instanceof Thunk) {
                        thunk = thunk.next();
                        onNext(loop, reject);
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
    }
    _.thunk;
    Thunk.Y = (function (Gen) {
        return $.Y(Gen);
    });
    Thunk.cont = (function (acc) {
        return acc;
    });
    return Thunk;
}());
exports.Thunk = Thunk;
var SumThunk = Thunk.Y(function (SumThunk) { return function (n, i, acc, cont, brk) {
    if (i === void 0) { i = 0; }
    if (acc === void 0) { acc = 0; }
    if (cont === void 0) { cont = function (_) { return _; }; }
    if (brk === void 0) { brk = false; }
    return ((brk) ?
        new Thunk(function () { return cont(acc); }) :
        (n < i) ?
            new Thunk(function () { return SumThunk(n, i, acc, cont, true); }) :
            (console.log({ i: i, acc: acc + i }),
                new Thunk(function () { return SumThunk(n, i + 1, acc + i, cont); })));
}; });
function test_0() {
    new Promise(function (resolve, reject) {
        ;
        (function loop(thunk) {
            if (thunk === void 0) { thunk = SumThunk(100).begin(); }
            try {
                if (thunk instanceof Thunk) {
                    thunk = thunk.next();
                    console.log('-------------');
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
        SumThunk(100).end(resolve, reject, function (next, reject) {
            console.log('-------------');
            new Promise(function (r) { return setTimeout(r, 1e2); })
                .then(next, reject);
        }, function (resolve, value, reject) {
            console.log({ value: value });
            resolve();
        });
    })
        .then(function (thunk) { return console.log({ thunk: thunk }); })
        .catch(console.error);
}
exports.default = Thunk;
