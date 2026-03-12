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
exports.Y = void 0;
var $ = __importStar(require("lib/common"));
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
Y.basic = Y;
Y._ = (function (gen) {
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
});
Y.trampoline = (function (Gen) {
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
Y.trampoline = (function (Gen) {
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
Y.cont = function (acc) { return acc; };
Y.Gen = function (f) { return (function (xx) {
    return function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        return f(xx, y);
    };
}); };
Y.Gen_tailrec = function (f) { return (function (xx) {
    return function () {
        var y = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            y[_i] = arguments[_i];
        }
        return f(xx, y);
    };
}); };
Y.Gen_cps = Y.Gen_tailrec;
var Thunk = /** @class */ (function () {
    function Thunk(f) {
        this.f = f;
    }
    Thunk.prototype.evaluate = function () {
        return this.f();
    };
    return Thunk;
}());
exports.default = Y;
