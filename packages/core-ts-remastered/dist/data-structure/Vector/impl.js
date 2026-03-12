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
exports.VectorMixin = exports.Vector = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var VectorInternalKeys = {
    Vector: Symbol(),
    array: Symbol(),
};
var _ = VectorInternalKeys;
var VectorMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.Vector] = true;
        this[_.array] = this.ctorArgs()[0];
        var instance;
        instance = this;
        Object.defineProperty(instance, 'length', {
            get: function () {
                return this.Vector('_')('array').length;
            },
            set: function (length) {
                if (length < 0) {
                    length = 0;
                }
                return this.Vector('_')('array').length = length;
            },
        });
        Object.defineProperty(instance, 'array', {
            get: function () {
                return this.Vector('_')('array');
            },
        });
        instance = instance.middleware(instance);
        instance = new Proxy(instance, {
            get: function (target, prop) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    return target.Vector('_')('array')[index];
                }
                return target[prop];
            },
            set: function (target, prop, value) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    target.Vector('_')('array')[index] = value;
                    return true;
                }
                target[prop] = value;
                return true;
            }
        });
        return instance;
    }), function (Vector) {
        Vector.prototype.Vector = (0, common_1.callMethod)(Vector, _);
        var Static = Vector.prototype.Vector.static;
        Static = Vector.prototype.Vector.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Vector] === true;
        });
        Vector.prototype.middleware = function (thisArg) { return thisArg; };
        Vector.prototype.new = function (array) {
            if (array === void 0) { array = []; }
            return newVector(this, array);
        };
        Vector.prototype.newVector = function (array) {
            if (array === void 0) { array = []; }
            /* middleware is invoked in Vector's constructor so reset middleware to the default one to prevent recursion upon creation
             return this.new(array) as HKT<Vector, T1>;
             */
            var middleware = this.constructor.prototype.middleware;
            this.constructor.prototype.middleware = Vector.prototype.middleware;
            var other = this.new(array);
            this.constructor.prototype.middleware = middleware;
            return other;
        };
        Vector.prototype.reduceL = function (acc, fReduce) {
            var array = this.Vector('_')('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                acc = fReduce(acc, array[i], i, this);
            }
            return acc;
        };
        Vector.prototype.reduceR = function (acc, fReduce) {
            var array = this.Vector('_')('array');
            for (var i = array.length - 1; !(i < 0); i--) {
                acc = fReduce(acc, array[i], i, this);
            }
            return acc;
        };
        Vector.prototype.map = function (fMap) {
            return 0 ||
                this.reduceL(this.newVector(), function (acc, value, index, thisArg) {
                    acc.push(fMap(value, index, thisArg));
                    return acc;
                });
        };
        Vector.prototype.forEach = function (callback) {
            this.reduceL(undefined, function (_, value, index, thisArg) {
                callback(value, index, thisArg);
                return _;
            });
        };
        Vector.prototype.some = function (predicate) {
            var array = this.Vector('_')('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                if (predicate(array[i], i, this)) {
                    return true;
                }
            }
            return false;
        };
        Vector.prototype.every = function (predicate) {
            var array = this.Vector('_')('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                if (!predicate(array[i], i, this)) {
                    return false;
                }
            }
            return true;
        };
        Vector.prototype.push = function () {
            var values = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                values[_i] = arguments[_i];
            }
            var array = this.Vector('_')('array');
            var prevLen = array.length;
            this.newVector(values).forEach(function (value) {
                array.push(value);
            });
            return array.length - prevLen;
        };
        Vector.prototype.findIndex = function (predicate) {
            var thisArg = this;
            var array = this.Vector('_')('array');
            var findIndex;
            findIndex = $.Y.trampoline($.Y.Gen_tailrec(function (findIndex, _a) {
                var _b = _a[0], i = _b === void 0 ? 0 : _b;
                var value = array[i];
                return !(i ^ array.length) ? i : predicate(value, i, thisArg) ? i : findIndex(i + 1);
            }));
            var i = findIndex();
            return i ^ array.length ? i : -1;
        };
        Vector.prototype.find = function (predicate) {
            var i = this.findIndex(function (value, index, thisArg) { return predicate(value, index, thisArg); });
            var array = this.Vector('_')('array');
            return i == -1 || !(i < array.length) ? undefined : array[i];
        };
        Vector.prototype.slice = function (indexBegin, indexEnd) {
            var _this = this;
            if (indexBegin === void 0) { indexBegin = 0; }
            if (indexEnd === void 0) { indexEnd = this.Vector('_')('array').length; }
            var array = this.Vector('_')('array');
            while ((indexBegin >> 31) & 1) {
                indexBegin += array.length;
            }
            while ((indexEnd >> 31) & 1) {
                indexEnd += array.length;
            }
            if (indexEnd < indexBegin) {
                throw new Error("The range is invalid for indexBegin=".concat(indexBegin, " and indexEnd=").concat(indexEnd, "."));
            }
            var slice;
            slice = $.Y.trampoline($.Y.Gen_tailrec(function (slice, _a) {
                var _b = _a[0], index = _b === void 0 ? indexBegin : _b, _c = _a[1], acc = _c === void 0 ? _this.newVector() : _c;
                return (index ^ indexEnd ?
                    slice(index + 1, (acc.push(array[index]), acc)) :
                    acc);
            }));
            return 0 ||
                slice();
        };
        Vector.prototype.shiftN = function (offset) {
            var array = this.Vector('_')('array');
            var n = 0;
            if (0 < offset) {
                n = min(array.length, offset);
            }
            else if (offset < 0) {
                n = min(array.length, -offset);
            }
            var shiftedVector = []; // test
            if (0 < offset) {
                shiftedVector = this.newVector(array).slice(0, n).Vector('_')('array');
                for (var i = n, iEnd = array.length; i < iEnd; i++) {
                    array[i - n] = array[i];
                }
            }
            else if (offset < 0) {
                shiftedVector = this.newVector(array).slice(-n).Vector('_')('array');
                /*for (let i = array.length - 1 - n; !(i < n); i--) {
                  array[i + n] = array[i];
                }*/
            }
            array.length -= n;
            return 0 ||
                this.newVector(shiftedVector);
        };
        Vector.prototype.splice = function (indexBegin, removeCount) {
            var values = [];
            for (var _i = 2; _i < arguments.length; _i++) {
                values[_i - 2] = arguments[_i];
            }
            var thisArg = this;
            var array = this.Vector('_')('array');
            while ((indexBegin >> 31) & 1) {
                indexBegin += array.length;
            }
            if (indexBegin > array.length) {
                indexBegin = array.length;
            }
            if (removeCount < 0) {
                throw new Error("Arguments are invalid for removeCount=".concat(removeCount, "."));
            }
            var valuesRemoved = this.newVector();
            for (var i = indexBegin, n = array.length; i < n; i++) {
                var iOffset = i - indexBegin;
                if (iOffset < values.length) {
                    if (iOffset < removeCount) {
                        valuesRemoved.Vector('_')('array')[iOffset] = array[i];
                        array[i] = values[iOffset];
                    }
                    else {
                        var offset = values.length - iOffset;
                        for (var j = n; (j--) ^ i;) {
                            array[j + offset] = array[j];
                        }
                        for (var j = 0; j ^ offset; j++) {
                            array[i + j] = values[iOffset + j];
                        }
                        break;
                    }
                }
                else {
                    if (iOffset < removeCount) {
                        var offset = removeCount - iOffset;
                        for (var j = 0; j < offset; j++) {
                            if (i + j < n) {
                                valuesRemoved.Vector('_')('array')[iOffset + j] = array[i + j];
                            }
                        }
                        for (var j = i + offset; j < n; j++) {
                            array[j - offset] = array[j];
                        }
                        if (array.length - offset < indexBegin) {
                            array.length = indexBegin;
                        }
                        else {
                            array.length -= offset;
                        }
                    }
                    break;
                }
            }
            // insert remaining values
            for (var i = array.length, n = indexBegin + values.length; i < n; i++) {
                //array[i] = values[values.length - n + i];
                array[i] = values[i - indexBegin];
            }
            return 0 ||
                valuesRemoved;
        };
        Vector.prototype.join = function (separator) {
            if (separator === void 0) { separator = ''; }
            return this.reduceL('', function (acc, value, i) { return i ? "".concat(acc).concat(separator).concat(value) : "".concat(value); });
        };
        Vector.prototype.equal = function (other, valueWiseEqual) {
            if (valueWiseEqual === void 0) { valueWiseEqual = function (value0, value1) { return value0 === value1; }; }
            var thisVector = this.Vector('_')('array');
            var otherVector = other.Vector('_')('array');
            if (thisVector.length == otherVector.length) {
                for (var i = 0, n = thisVector.length; i ^ n; i++) {
                    if (!valueWiseEqual(thisVector[i], otherVector[i])) {
                        return false;
                    }
                }
                return true;
            }
            return false;
        };
        Vector.prototype.reverse = function () {
            var array = this.Vector('_')('array');
            for (var i = 0, iEnd = array.length >> 1, n = array.length - 1; i ^ iEnd; i++) {
                var tmp = array[i];
                array[i] = array[n - i];
                array[n - i] = tmp;
            }
            return this;
        };
        Vector.prototype.toString = function () {
            return this.Vector('_')('array').toString();
        };
        Vector.prototype.deleteAt = function (index) {
            delete this[_.array][index];
        };
        Vector.prototype.concat = function (rear) {
            var _this = this;
            rear.forEach(function (value) { _this.push(value); });
            return this;
        };
        return Vector;
    });
});
exports.VectorMixin = VectorMixin;
var Vector = (function () {
    var Vector;
    Vector = (function () {
        var Vector;
        Vector = (function () {
            return 0 ||
                $.applyL(VectorSuper())($.applyR(function (_) { return VectorMixin()(_); }))(function (_) { return _; });
        })();
        var cloneVector = function () { return VectorThunk(); };
        cloneVector = function () {
            var NextVector = VectorThunk();
            var callMethod = NextVector.prototype.Vector;
            $.Class.clone(Vector, NextVector);
            NextVector.prototype.Vector = callMethod;
            return NextVector;
        };
        Vector.static = Vector.prototype.Vector.static;
        Vector.static.static = Vector.static;
        Vector.static.ES6 = Vector;
        Vector.static.clone = cloneVector;
        Vector.static.hof = {
            map: (function (f) {
                return function (Vector) {
                    return $.Class.override(Vector, 'middleware')(function (middleware) { return function (thisArg) { return middleware(thisArg).map(f); }; });
                };
            })
        };
        $.initializeProperties(Vector.static, Vector);
        return Vector;
    });
    var VectorThunk = Vector;
    Vector.Super = (function () {
        return $.applyL(new $.Class(function (array) {
            if (array === void 0) { array = []; }
            this.ctorArgs = function () { return [array]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var VectorSuper = Vector.Super;
    var Static = Vector().static;
    $.initializeProperties(Static, Vector, 'ES6', 'clone', 'is', 'hof');
    return Vector;
})();
exports.Vector = Vector;
exports.default = Vector;
var newVector = (function (thisArg, array) {
    return new (thisArg.constructor /* || Vector<T0>()*/)(array);
});
