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
exports.ThunkMixin = exports.Thunk = void 0;
var $ = __importStar(require("lib/$1"));
var common_1 = require("lib/data-structure/common");
var ThunkInternalKeys = {
    Thunk: Symbol(),
    thunk: Symbol(),
};
var _ = ThunkInternalKeys;
var ThunkMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.Thunk] = true;
        var thunk = this.ctorArgs()[0];
        this[_.thunk] = thunk;
    }), function (Thunk) {
        Thunk.prototype.Thunk = (0, common_1.callMethod)(Thunk, _);
        var Static = Thunk.prototype.Thunk.static;
        Static = Thunk.prototype.Thunk.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Thunk] === true;
        });
        var isThunk = Static.is;
        Static.Y = function (Gen) { return $.Y(Gen); };
        Static.Generator = Static.Y;
        Thunk.prototype.new = function (thunk) {
            return newThunk(this, thunk);
        };
        Thunk.prototype.newThunk = function (thunk) {
            var Static = this.Thunk.static;
            return this.new(thunk);
        };
        Thunk.prototype.begin = function () {
            return this;
        };
        Thunk.prototype.evaluate = function () {
            return this[_.thunk]();
        };
        Thunk.prototype.next = Thunk.prototype.evaluate;
        Thunk.prototype.evaluateAll = function (_a) {
            var resolve = _a.resolve, reject = _a.reject, onNext = _a.onNext, onResolve = _a.onResolve;
            ;
            (function loop(iterator) {
                try {
                    if (isThunk(iterator)) {
                        onNext(function () { return loop(iterator.next()); }, reject);
                    }
                    else {
                        var value_1 = iterator;
                        onResolve(function () { return resolve(value_1); }, reject, value_1);
                    }
                }
                catch (err) {
                    reject(err);
                }
            })(this.begin());
        };
        Thunk.prototype.end = Thunk.prototype.evaluateAll;
        return Thunk;
    });
});
exports.ThunkMixin = ThunkMixin;
var Thunk = (function () {
    var Thunk;
    Thunk = (function () {
        var Thunk;
        Thunk = (function () {
            return 0 ||
                $.applyL(ThunkSuper())($.applyR(function (_) { return ThunkMixin()(_); }))(function (_) { return _; });
        })();
        var cloneThunk = function () { return ThunkThunk(); };
        cloneThunk = function () {
            var NextThunk = ThunkThunk();
            var callMethod = NextThunk.prototype.Thunk;
            $.Class.clone(Thunk, NextThunk);
            NextThunk.prototype.Thunk = callMethod;
            return NextThunk;
        };
        Thunk.static = Thunk.prototype.Thunk.static;
        Thunk.static.static = Thunk.static;
        Thunk.static.ES6 = Thunk;
        Thunk.static.clone = cloneThunk;
        Thunk.static.hof = {};
        $.initializeProperties(Thunk.static, Thunk);
        return Thunk;
    });
    var ThunkThunk = Thunk;
    Thunk.Super = (function () {
        return $.applyL(new $.Class(function (thunk) {
            this.ctorArgs = function () { return [thunk]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var ThunkSuper = Thunk.Super;
    var Static = Thunk().static;
    $.initializeProperties(Static, Thunk, 'ES6', 'clone', 'is', 'hof', 'static', 'Generator', 'Y');
    return Thunk;
})();
exports.Thunk = Thunk;
exports.default = Thunk;
var newThunk = (function (thisArg, thunk) {
    return new (thisArg.constructor /* || Thunk<T0>()*/)(thunk);
});
