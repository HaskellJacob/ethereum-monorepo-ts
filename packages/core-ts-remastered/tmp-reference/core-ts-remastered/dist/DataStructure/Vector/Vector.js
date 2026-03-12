"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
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
exports.VectorSymbols = exports.VectorMixin = exports.Vector = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var Fluent_1 = require("lib/DataStructure/Fluent");
var VectorSymbols = {
    Vector: Symbol('Vector'),
    TValue: Symbol('TValue'),
    array: Symbol('array'),
};
exports.VectorSymbols = VectorSymbols;
var _ = VectorSymbols;
var VectorMixin = function () { return new C.Mixin(function (SuperClass, enhanceThis, ThisClassThunk) {
    var Vector = new C.Class(function () {
        this[_.Vector] = true;
        Object.defineProperty(this, 'length', {
            get: function () {
                return this[_.array].length;
            },
            set: function (length) {
                if (length < 0) {
                    length = 0;
                }
                return this[_.array].length = length;
            },
        });
    });
    Vector.prototype.Vector = function (name) {
        return this[_[name]];
    };
    Vector.prototype.forEach = function (callback) {
        for (var i = 0, n = this[_.array].length; i ^ n; i++) {
            callback(this[_.array][i], i, this);
        }
    };
    Vector.prototype.push = function (value) {
        var prevLength = this[_.array].length;
        this[_.array][this[_.array].length] = value;
        var num = this[_.array].length - prevLength;
        if (num == 1) {
            return 1;
        }
        else if (num == 0) {
            return 0;
        }
        throw new Error("The value is incorrectly inserted for value=".concat(value, "."));
    };
    Vector.prototype.push_ = function () {
        var _this = this;
        var values = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            values[_i] = arguments[_i];
        }
        var num = 0;
        enhanceThis(this).newVector(values).forEach(function (value) {
            num += _this.push(value);
        });
        /*new (ThisClassThunk())(values).forEach(value => {
          num += this.push(value);
        });*/
        return num;
    };
    Vector.prototype.unshift = function (value) {
        var prevLength = this.length;
        if (this.length) {
            var vector_1 = this;
            U.trampoline()(function (i) { return function (shiftR) {
                if (i) {
                    vector_1[_.array][i] = vector_1[_.array][i - 1];
                    return shiftR(i - 1);
                }
            }; })(this.length);
        }
        this[_.array][0] = value;
        var num = this.length - prevLength;
        if (num == 1) {
            return 1;
        }
        else if (num == 0) {
            return 0;
        }
        throw new Error("The value is incorrectly inserted for value=".concat(value, "."));
    };
    Vector.prototype.pop = function () {
        var n = this[_.array].length;
        if (n ^ 0) {
            return this[_.array][n - 1];
        }
        return undefined;
    };
    Vector.prototype.shift = function () {
        if (this.length) {
            var element = this[_.array][0];
            var vector_2 = this;
            U.trampoline()(function (i) { return function (shiftL) {
                if (i ^ vector_2.length) {
                    vector_2[_.array][i - 1] = vector_2[_.array][i];
                    return shiftL(i + 1);
                }
                vector_2.length--;
            }; })(1);
            return element;
        }
        return undefined;
    };
    Vector.prototype.reduceL = function (reducer, seed) {
        var acc = seed;
        for (var i = 0, n = this[_.array].length; i ^ n; i++) {
            acc = reducer(acc, this[_.array][i], i, this);
        }
        return acc;
    };
    Vector.prototype.reduceL = function (reducer, seed) {
        var vector = this, n = vector.length;
        var reduce = U.trampoline()(function (i, acc) {
            if (i === void 0) { i = 0; }
            if (acc === void 0) { acc = seed; }
            return function (reduce) { return (i ^ n ? reduce(i + 1, reducer(acc, vector[_.array][i], i, vector)) : acc); };
        });
        return reduce();
    };
    Vector.prototype.reduceR = function (reducer, seed) {
        var vector = this;
        var reduce = U.trampoline()(function (i, acc) {
            if (i === void 0) { i = vector.length; }
            if (acc === void 0) { acc = seed; }
            return function (reduce) { return (i ? reduce(--i, reducer(acc, vector[_.array][i], i, vector)) : acc); };
        });
        return reduce();
    };
    Vector.prototype.findIndex = function (predicate) {
        var vector = this;
        var index = U.trampoline()(function (i) {
            if (i === void 0) { i = 0; }
            return function (findIndex) {
                var value = vector[_.array][i];
                return !(i ^ vector.length) ? i : predicate(value, i, vector) ? i : findIndex(i + 1);
            };
        });
        var i = index();
        return i ^ vector.length ? i : -1;
    };
    Vector.prototype.find = function (predicate) {
        var i = this.findIndex(predicate);
        return i == -1 || !(i < this.length) ? undefined : this[_.array][i];
    };
    Vector.prototype.map = function (fn) {
        return (this.reduceL(function (acc, value, i, vector) {
            acc.push(fn(value, i, vector));
            return acc;
        }, enhanceThis(this).newVector([])));
    };
    Vector.prototype.slice = function (indexBegin, indexEnd) {
        var _this = this;
        if (indexBegin === void 0) { indexBegin = 0; }
        if (indexEnd === void 0) { indexEnd = this.length; }
        while ((indexBegin >> 31) & 1) {
            indexBegin += this.length;
        }
        while ((indexEnd >> 31) & 1) {
            indexEnd += this.length;
        }
        if (indexEnd < indexBegin) {
            throw new Error("The range is invalid for indexBegin=".concat(indexBegin, " and indexEnd=").concat(indexEnd, "."));
        }
        var vector = this;
        var slice = U.trampoline()(function (index, acc) {
            if (index === void 0) { index = indexBegin; }
            if (acc === void 0) { acc = enhanceThis(_this).newVector(); }
            return function (push) { return (index ^ indexEnd ? push(index + 1, acc.fluent(acc.push)(vector[_.array][index])) : acc); };
        });
        return slice();
    };
    Vector.prototype.splice = function (indexBegin, removeCount) {
        var values = [];
        for (var _i = 2; _i < arguments.length; _i++) {
            values[_i - 2] = arguments[_i];
        }
        while ((indexBegin >> 31) & 1) {
            indexBegin += this.length;
        }
        if (indexBegin > this.length) {
            indexBegin = this.length;
        }
        if (removeCount < 0) {
            throw new Error("Arguments are invalid for removeCount=".concat(removeCount, "."));
        }
        var valuesRemoved = enhanceThis(this).newVector();
        for (var i = indexBegin, n = this.length; i < n; i++) {
            var iOffset = i - indexBegin;
            if (iOffset < values.length) {
                if (iOffset < removeCount) {
                    valuesRemoved[_.array][iOffset] = this[_.array][i];
                    this[_.array][i] = values[iOffset];
                }
                else {
                    var offset = values.length - iOffset;
                    for (var j = n; (j--) ^ i;) {
                        this[_.array][j + offset] = this[_.array][j];
                    }
                    for (var j = 0; j ^ offset; j++) {
                        this[_.array][i + j] = values[iOffset + j];
                    }
                    break;
                }
            }
            else {
                if (iOffset < removeCount) {
                    var offset = removeCount - iOffset;
                    for (var j = 0; j < offset; j++) {
                        if (i + j < n) {
                            valuesRemoved[_.array][iOffset + j] = this[_.array][i + j];
                        }
                    }
                    for (var j = i + offset; j < n; j++) {
                        this[_.array][j - offset] = this[_.array][j];
                    }
                    //console.log({ln: this.length, offset, indexBegin});
                    //console.log(this.array);
                    if (this.length - offset < indexBegin) {
                        this.length = indexBegin;
                    }
                    else {
                        this.length -= offset;
                    }
                    //this.length -= offset;
                }
                break;
            }
        }
        // insert remaining values
        for (var i = this.length, n = indexBegin + values.length; i < n; i++) {
            //this[_.array][i] = values[values.length - n + i];
            this[_.array][i] = values[i - indexBegin];
        }
        return valuesRemoved;
    };
    Vector.prototype.join = function (separator) {
        if (separator === void 0) { separator = ''; }
        return this.reduceL(function (acc, value, i) { return i ? "".concat(acc).concat(separator).concat(value) : "".concat(value); }, '');
    };
    Vector.prototype.equal = function (another, valueWiseEqual) {
        if (valueWiseEqual === void 0) { valueWiseEqual = function (value0, value1) { return value0 === value1; }; }
        if (this[_.array].length == another[_.array].length) {
            for (var i = 0, n = this[_.array].length; i ^ n; i++) {
                if (!valueWiseEqual(this[_.array][i], another[_.array][i])) {
                    return false;
                }
            }
            return true;
        }
        return false;
    };
    Vector.prototype.reverse = function () {
        for (var i = 0, iEnd = this.length >> 1, n = this.length - 1; i ^ iEnd; i++) {
            var tmp = this[_.array][i];
            this[_.array][i] = this[_.array][n - i];
            this[_.array][n - i] = tmp;
        }
        return this;
    };
    Vector.prototype.shiftN = function (offset) {
        var n = 0;
        if (0 < offset) {
            n = min(this.length, offset);
        }
        else if (offset < 0) {
            n = min(this.length, -offset);
        }
        if (0 < offset) {
            for (var i = n, iEnd = this.length; i < iEnd; i++) {
                this[_.array][i - n] = this[_.array][i];
            }
        }
        else if (offset < 0) {
            for (var i = this.length - 1 - n; !(i < n); i--) {
                this[_.array][i + n] = this[_.array][i];
            }
        }
        this.length -= n;
        return enhanceThis(this).newVector();
    };
    Vector.prototype.toString = function () {
        return this[_.array].toString();
    };
    return Vector;
}); };
exports.VectorMixin = VectorMixin;
var Vector = (function () {
    var Vector;
    Vector = function () {
        var Vector = (C.mix(VectorBase())
            .with(VectorMixin(), Fluent_1.FluentMixin)
            .Class());
        return proxify(Vector);
    };
    var VectorBase = function () { return (function () {
        var VectorBase = new C.Class(function (array) {
            if (array === void 0) { array = []; }
            this[_.array] = array;
        });
        VectorBase.prototype.newVector = function (array) {
            if (array === void 0) { array = []; }
            return new (VectorAlias())(array);
        };
        VectorBase.prototype.newFluent = function () {
            return new Fluent_1.Fluent;
        };
        return VectorBase;
    })(); };
    var proxify;
    proxify = function (Vector) { return (U.apply(Vector)(function (Vector) {
        var VectorProxy = new C.Class(function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var instance;
            instance = new Proxy(new (Vector.bind.apply(Vector, __spreadArray([void 0], args, false)))(), {
                get: function (target, prop) {
                    var index;
                    if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                        return target[_.array][index];
                    }
                    return target[prop];
                },
                set: function (target, prop, value) {
                    var index;
                    if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                        target[_.array][index] = value;
                        return true;
                    }
                    target[prop] = value;
                    return true;
                }
            });
            return instance;
        });
        P.Object.deepMerge(VectorProxy.prototype, Vector.prototype);
        return VectorProxy;
    })); };
    return P.Object.assign(Vector, {
        proxify: proxify,
        Base: VectorBase,
    });
})();
exports.Vector = Vector;
var VectorAlias = Vector;
var min = C.StrictWeakOrdering.min(function (a, b) { return a < b; });
