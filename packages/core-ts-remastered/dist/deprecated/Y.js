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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gen_tailrec_ = exports.Gen_cps_ = exports.Gen_ = exports.Y_trampoline = exports.Y_memoized = exports.Y_ = exports.Y = exports.cont = exports.Gen = void 0;
var $ = __importStar(require("lib/common"));
var Thunk = /** @class */ (function () {
    function Thunk(f) {
        this.f = f;
    }
    Thunk.prototype.evaluate = function () {
        return this.f();
    };
    return Thunk;
}());
var cont;
exports.cont = cont = function (_) { return _; };
var Y;
exports.Y = Y = (function (Gen) {
    return ((function (x) { return x(x); })((function (x) { return (function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        return Gen((function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return x(x).apply(void 0, y);
        })).apply(void 0, y);
    }); })));
});
exports.Y = Y = (function (Gen) {
    return ((function (x) { return x(x); })((function (x) { return (Gen((function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        return x(x).apply(void 0, y);
    }))); })));
});
var Y_;
exports.Y_ = Y_ = function (gen) {
    var xx;
    return 0 ||
        (function (x) { return x(x, 0); })($.create(function (x, i) { return (xx = (function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return x(x, i + 1).apply(void 0, as);
        }),
            gen(xx, i)); }));
};
var memoize;
memoize = function (cache) {
    if (cache === void 0) { cache = {}; }
    return (function (xx) { return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        var key = JSON.stringify(args);
        return cache[key] || (cache[key] = xx.apply(void 0, args));
    }); });
};
var Y_memoized;
exports.Y_memoized = Y_memoized = (function (Gen, cache) {
    if (cache === void 0) { cache = {}; }
    return (function (x) { return x(x); })(function (x) { return (function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        var key = JSON.stringify(y);
        if (cache[key])
            return cache[key];
        var value = Gen((function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return x(x).apply(void 0, y);
        })).apply(void 0, y);
        return (cache[key] = value);
    }); });
});
exports.Y_memoized = Y_memoized = (function (Gen) {
    var xx;
    var _memoize = memoize();
    return 0 ||
        (function (x) { return x(x); })(function (x) { return _memoize((xx = (function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return x(x).apply(void 0, y);
        }),
            Gen(xx))); });
});
var memoizeGen;
memoizeGen = function (Gen) {
    var _memoize = memoize();
    return 0 ||
        (function (xx) { return _memoize(Gen(xx)); });
};
var memoizeGen_cps;
memoizeGen_cps = function (Gen) {
    var cache = {};
    var cached;
    cached = function (k, v) { return ((typeof cache[k] !== 'undefined') ?
        [true, cache[k]] :
        [false, cache[k] = v]); };
    return 0 ||
        (function (xx) { return function (_) {
            var y = [];
            for (var _i = 1; _i < arguments.length; _i++) {
                y[_i - 1] = arguments[_i];
            }
            return Gen(xx).apply(void 0, __spreadArray([cached], y, false));
        }; });
};
var Gen_;
exports.Gen_ = Gen_ = function (f) { return (function (xx) {
    return function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        return f(xx, y);
    };
}); };
var Gen_tailrec_;
exports.Gen_tailrec_ = Gen_tailrec_ = function (f) { return (function (xx) {
    return function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        return f(xx, y);
    };
}); };
var Gen_cps_;
exports.Gen_cps_ = Gen_cps_ = Gen_tailrec_;
var SumGen;
SumGen = Gen_(function (sum, _a) {
    var n = _a[0];
    return ((n == 0) ?
        0 :
        (n + sum(n - 1)));
});
var SumGen_tailrec;
SumGen_tailrec = Gen_tailrec_(function (sum, _a) {
    var n = _a[0], _b = _a[1], acc = _b === void 0 ? 0 : _b;
    return ((n == 0) ?
        acc + 0 :
        sum(n - 1, acc + n));
});
var SumGen_cps;
SumGen_cps = Gen_cps_(function (sum, _a) {
    var n = _a[0], _b = _a[1], cont = _b === void 0 ? function (acc) { return acc; } : _b;
    return ((n == 0) ?
        cont(0) :
        sum(n - 1, function (acc) { return (cont(acc + n)); }));
});
var FibGen;
FibGen = Gen_(function (fib, _a) {
    var n = _a[0];
    return ((n == 0) ?
        0 :
        (n == 1) ?
            1 :
            (fib(n - 1) + fib(n - 2)));
});
var FibGen_cps;
FibGen_cps = Gen_cps_(function (fib, _a) {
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
        Gen_cps_(function (fib, _a) {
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
FibGen_cps_0 = Gen_cps_(function (fib, _a) {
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
var Gen = {
    memoize: memoizeGen,
    memoize_cps: memoizeGen_cps,
    Sum: SumGen,
    Sum_tailrec: SumGen_tailrec,
    Sum_cps: SumGen_cps,
    Fib: FibGen,
    Fib_cps: FibGen_cps,
};
exports.Gen = Gen;
var _trampoline;
_trampoline = (function (Gen) {
    return (function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        var Thunk = /** @class */ (function () {
            function Thunk(f) {
                this.f = f;
            }
            Thunk.prototype.evaluate = function () {
                return this.f();
            };
            return Thunk;
        }());
        var xx;
        xx = (function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return new Thunk(function () { return Gen(xx).apply(void 0, y); });
        });
        var value = Gen(xx).apply(void 0, y);
        while (value instanceof Thunk)
            value = value.evaluate();
        return value;
    });
});
var trampoline;
trampoline = (function (Gen) {
    return (function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        var xx;
        xx = (function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return new Thunk(function () { return Gen(xx).apply(void 0, y); });
        });
        var value = Gen(xx).apply(void 0, y);
        while (value instanceof Thunk)
            value = value.evaluate();
        return value;
    });
});
trampoline = (function (Gen) {
    return (function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        var xx;
        xx = ((function (x) { return x(x); })((function (x) { return (function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return new Thunk(function () { return Gen(x(x)).apply(void 0, y); });
        }); })));
        var value = Gen(xx).apply(void 0, y);
        while (value instanceof Thunk)
            value = value.evaluate();
        return value;
    });
});
var Y_trampoline = trampoline;
exports.Y_trampoline = Y_trampoline;
var answer = function () { return Y(SumGen)(100); };
answer = function () { return Y_memoized(FibGen)(100); };
answer = function () { return Y(Gen.memoize(Gen.Fib))(100); };
answer = function () { return Y_trampoline(Gen.Sum_tailrec)(100); };
answer = function () { return Y_trampoline(Gen.Sum_cps)(1000); };
answer = function () { return Y_trampoline(Gen.Fib_cps)(100); };
answer = function () { return Y_trampoline(Gen.memoize_cps(FibGen_cps_0))(function (k, v) {
    if (v === void 0) { v = -1; }
    return [false, v];
}, 100); };
