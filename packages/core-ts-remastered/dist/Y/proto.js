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
exports.Gen_tailrec_ = exports.Gen_cps_ = exports.Gen_ = exports.trampoline = exports.Y_trampoline = exports.Y_memoized = exports.Y_ = exports.Y = exports.cont = exports.Thunk = exports.Gen = void 0;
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
exports.Thunk = Thunk;
;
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
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return x(x, i + 1).apply(void 0, y);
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
    return (function (x) { return x(x); })($.create(function (x) { return (function () {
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
    }); }));
});
exports.Y_memoized = Y_memoized = (function (Gen) {
    var xx;
    var _memoize = memoize();
    return 0 ||
        (function (x) { return x(x); })($.create(function (x) { return _memoize((xx = (function () {
            var y = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                y[_i] = arguments[_i];
            }
            return x(x).apply(void 0, y);
        }),
            Gen(xx))); }));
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
var a = function () {
    var y = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        y[_i] = arguments[_i];
    }
    return 3;
};
var Gen_cps_;
exports.Gen_cps_ = Gen_cps_ = Gen_tailrec_;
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
exports.trampoline = trampoline = (function (Gen) {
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
exports.trampoline = trampoline = (function (Gen) {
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
var Gen = {
    memoize: memoizeGen,
    memoize_cps: memoizeGen_cps,
};
exports.Gen = Gen;
