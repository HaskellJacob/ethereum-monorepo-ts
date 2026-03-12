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
exports.IteratorMixin = exports.Iterator = void 0;
var $ = __importStar(require("lib/$1"));
var common_1 = require("lib/data-structure/common");
var IteratorInternalKeys = {
    Iterator: Symbol(),
    thunk: Symbol(),
};
var _ = IteratorInternalKeys;
var IteratorMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.Iterator] = true;
        var _a = this.ctorArgs(), thunk = _a[0], value = _a[1];
        this[_.thunk] = thunk;
        this.value = value;
        this.shouldSkip = false;
    }), function (Iterator) {
        Iterator.prototype.Iterator = (0, common_1.callMethod)(Iterator, _);
        var Static = Iterator.prototype.Iterator.static;
        Static = Iterator.prototype.Iterator.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Iterator] === true;
        });
        var isIterator = Static.is;
        Static.Y = function (Gen) { return $.Y(Gen); };
        Static.Generator = Static.Y;
        Iterator.prototype.new = function (thunk, value) {
            return newIterator(this, thunk, value);
        };
        Iterator.prototype.newIterator = function (thunk, value) {
            var Static = this.Iterator.static;
            return this.new(thunk, value);
        };
        Iterator.prototype.skip = function () {
            this.shouldSkip = true;
            return this;
        };
        Iterator.prototype.transplant = function (next) {
            this[_.thunk] = next[_.thunk];
            this.value = next.value;
            this.shouldSkip = next.shouldSkip;
        };
        Iterator.prototype.begin = function () {
            return this;
        };
        Iterator.prototype.evaluate = function () {
            var iterator = this[_.thunk]();
            while (isIterator(iterator) && iterator.shouldSkip) {
                iterator = iterator[_.thunk]();
            }
            return iterator;
        };
        Iterator.prototype.next = Iterator.prototype.evaluate;
        Iterator.prototype.evaluateAll = function (_a) {
            var resolve = _a.resolve, reject = _a.reject, onNext = _a.onNext, onResolve = _a.onResolve;
            ;
            (function loop(iterator) {
                try {
                    if (isIterator(iterator)) {
                        var value = iterator.value;
                        onNext(function () { return loop(iterator.next()); }, reject, value);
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
        Iterator.prototype.end = Iterator.prototype.evaluateAll;
        return Iterator;
    });
});
exports.IteratorMixin = IteratorMixin;
var Iterator = (function () {
    var Iterator;
    Iterator = (function () {
        var Iterator;
        Iterator = (function () {
            return 0 ||
                $.applyL(IteratorSuper())($.applyR(function (_) { return IteratorMixin()(_); }))(function (_) { return _; });
        })();
        var cloneIterator = function () { return IteratorThunk(); };
        cloneIterator = function () {
            var NextIterator = IteratorThunk();
            var callMethod = NextIterator.prototype.Iterator;
            $.Class.clone(Iterator, NextIterator);
            NextIterator.prototype.Iterator = callMethod;
            return NextIterator;
        };
        Iterator.static = Iterator.prototype.Iterator.static;
        Iterator.static.static = Iterator.static;
        Iterator.static.ES6 = Iterator;
        Iterator.static.clone = cloneIterator;
        Iterator.static.hof = {};
        $.initializeProperties(Iterator.static, Iterator);
        return Iterator;
    });
    var IteratorThunk = Iterator;
    Iterator.Super = (function () {
        return $.applyL(new $.Class(function (thunk, value) {
            this.ctorArgs = function () { return [thunk, value]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var IteratorSuper = Iterator.Super;
    var Static = Iterator().static;
    $.initializeProperties(Static, Iterator, 'ES6', 'clone', 'is', 'hof', 'static', 'Generator', 'Y');
    return Iterator;
})();
exports.Iterator = Iterator;
exports.default = Iterator;
var newIterator = (function (thisArg, thunk, value) {
    return new (thisArg.constructor /* || Iterator<T0>()*/)(thunk, value);
});
