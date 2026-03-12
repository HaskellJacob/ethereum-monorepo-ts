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
exports.ArrayMixin = exports.Array = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var ArrayInternalKeys = {
    Array: Symbol(),
    array: Symbol(),
};
var _ = ArrayInternalKeys;
var ArrayMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.Array] = true;
        this[_.array] = this.ctorArgs()[0];
        var instance = this;
        Object.defineProperty(instance, 'length', {
            get: function () {
                return this.Array('_')('array').length;
            },
            set: function (length) {
                if (length < 0) {
                    length = 0;
                }
                return this.Array('_')('array').length = length;
            },
        });
        Object.defineProperty(instance, 'array', {
            get: function () {
                return this.Array('_')('array');
            },
        });
        instance = instance.middleware(instance);
        instance = new Proxy(instance, {
            get: function (target, prop) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    return target.Array('_')('array')[index];
                }
                return target[prop];
            },
            set: function (target, prop, value) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    target.Array('_')('array')[index] = value;
                    return true;
                }
                target[prop] = value;
                return true;
            }
        });
        return instance;
    }), function (Array) {
        Array.prototype.Array = (0, common_1.callMethod)(Array, _);
        var Static = Array.prototype.Array.static;
        Static = Array.prototype.Array.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Array] === true;
        });
        Static.hof = {
            map: (function (f) {
                return function (Array) {
                    return $.Class.override(Array.clone(), 'middleware')(function (middleware) { return function (thisArg) { return middleware(thisArg).map(f); }; });
                };
            })
        };
        Array.prototype.middleware = function (thisArg) { return thisArg; };
        Array.prototype.new = function (array) {
            if (array === void 0) { array = []; }
            return newArray(this, array);
        };
        Array.prototype.newArray = function (array) {
            if (array === void 0) { array = []; }
            /* middleware is invoked in Array's constructor so reset middleware to the default one to prevent recursion upon creation
             return this.new(array) as HKT<Array, T1>;
             */
            var middleware = this.constructor.prototype.middleware;
            this.constructor.prototype.middleware = Array.prototype.middleware;
            var other = this.new(array);
            this.constructor.prototype.middleware = middleware;
            return other;
        };
        Array.prototype.reduceL = function (acc, fReduce) {
            var array = this.Array('_')('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                acc = fReduce(acc, array[i], i, this);
            }
            return acc;
        };
        Array.prototype.reduceR = function (acc, fReduce) {
            var array = this.Array('_')('array');
            for (var i = array.length - 1; !(i < 0); i--) {
                acc = fReduce(acc, array[i], i, this);
            }
            return acc;
        };
        Array.prototype.map = function (fMap) {
            return 0 ||
                this.reduceL(this.newArray(), function (acc, value, index, thisArg) {
                    acc.push(fMap(value, index, thisArg));
                    return acc;
                });
        };
        Array.prototype.forEach = function (callback) {
            this.reduceL(undefined, function (_, value, index, thisArg) {
                callback(value, index, thisArg);
                return _;
            });
        };
        Array.prototype.some = function (predicate) {
            var array = this.Array('_')('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                if (predicate(array[i], i, this)) {
                    return true;
                }
            }
            return false;
        };
        Array.prototype.every = function (predicate) {
            var array = this.Array('_')('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                if (!predicate(array[i], i, this)) {
                    return false;
                }
            }
            return true;
        };
        Array.prototype.push = function () {
            var values = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                values[_i] = arguments[_i];
            }
            var array = this.Array('_')('array');
            var prevLen = array.length;
            this.newArray(values).forEach(function (value) {
                array.push(value);
            });
            return array.length - prevLen;
        };
        Array.prototype.findIndex = function (predicate) {
            var thisArg = this;
            var array = this.Array('_')('array');
            var findIndex;
            findIndex = $.Y.trampoline($.Y.Gen_tailrec(function (findIndex, _a) {
                var _b = _a[0], i = _b === void 0 ? 0 : _b;
                var value = array[i];
                return !(i ^ array.length) ? i : predicate(value, i, thisArg) ? i : findIndex(i + 1);
            }));
            var i = findIndex();
            return i ^ array.length ? i : -1;
        };
        Array.prototype.find = function (predicate) {
            var i = this.findIndex(function (value, index, thisArg) { return predicate(value, index, thisArg); });
            var array = this.Array('_')('array');
            return i == -1 || !(i < array.length) ? undefined : array[i];
        };
        Array.prototype.slice = function (indexBegin, indexEnd) {
            var _this = this;
            if (indexBegin === void 0) { indexBegin = 0; }
            if (indexEnd === void 0) { indexEnd = this.Array('_')('array').length; }
            var array = this.Array('_')('array');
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
                var _b = _a[0], index = _b === void 0 ? indexBegin : _b, _c = _a[1], acc = _c === void 0 ? _this.newArray() : _c;
                return (index ^ indexEnd ?
                    slice(index + 1, (acc.push(array[index]), acc)) :
                    acc);
            }));
            return 0 ||
                slice();
        };
        Array.prototype.shiftN = function (offset) {
            var array = this.Array('_')('array');
            var n = 0;
            if (0 < offset) {
                n = min(array.length, offset);
            }
            else if (offset < 0) {
                n = min(array.length, -offset);
            }
            var shiftedArray = []; // test
            if (0 < offset) {
                shiftedArray = this.newArray(array).slice(0, n).Array('_')('array');
                for (var i = n, iEnd = array.length; i < iEnd; i++) {
                    array[i - n] = array[i];
                }
            }
            else if (offset < 0) {
                shiftedArray = this.newArray(array).slice(-n).Array('_')('array');
                /*for (let i = array.length - 1 - n; !(i < n); i--) {
                  array[i + n] = array[i];
                }*/
            }
            array.length -= n;
            return 0 ||
                this.newArray(shiftedArray);
        };
        Array.prototype.splice = function (indexBegin, removeCount) {
            var values = [];
            for (var _i = 2; _i < arguments.length; _i++) {
                values[_i - 2] = arguments[_i];
            }
            var thisArg = this;
            var array = this.Array('_')('array');
            while ((indexBegin >> 31) & 1) {
                indexBegin += array.length;
            }
            if (indexBegin > array.length) {
                indexBegin = array.length;
            }
            if (removeCount < 0) {
                throw new Error("Arguments are invalid for removeCount=".concat(removeCount, "."));
            }
            var valuesRemoved = this.newArray();
            for (var i = indexBegin, n = array.length; i < n; i++) {
                var iOffset = i - indexBegin;
                if (iOffset < values.length) {
                    if (iOffset < removeCount) {
                        valuesRemoved.Array('_')('array')[iOffset] = array[i];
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
                                valuesRemoved.Array('_')('array')[iOffset + j] = array[i + j];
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
        Array.prototype.join = function (separator) {
            if (separator === void 0) { separator = ''; }
            return this.reduceL('', function (acc, value, i) { return i ? "".concat(acc).concat(separator).concat(value) : "".concat(value); });
        };
        Array.prototype.equal = function (other, valueWiseEqual) {
            if (valueWiseEqual === void 0) { valueWiseEqual = function (value0, value1) { return value0 === value1; }; }
            var thisArray = this.Array('_')('array');
            var otherArray = other.Array('_')('array');
            if (thisArray.length == otherArray.length) {
                for (var i = 0, n = thisArray.length; i ^ n; i++) {
                    if (!valueWiseEqual(thisArray[i], otherArray[i])) {
                        return false;
                    }
                }
                return true;
            }
            return false;
        };
        Array.prototype.reverse = function () {
            var array = this.Array('_')('array');
            for (var i = 0, iEnd = array.length >> 1, n = array.length - 1; i ^ iEnd; i++) {
                var tmp = array[i];
                array[i] = array[n - i];
                array[n - i] = tmp;
            }
            return this;
        };
        Array.prototype.toString = function () {
            return this.Array('_')('array').toString();
        };
        Array.prototype.deleteAt = function (index) {
            delete this[_.array][index];
        };
        Array.prototype.concat = function (rear) {
            var _this = this;
            rear.forEach(function (value) { _this.push(value); });
            return this;
        };
        return Array;
    });
});
exports.ArrayMixin = ArrayMixin;
var Array = (function () {
    var Array;
    Array = (function () {
        var Array;
        Array = (function () {
            return 0 ||
                $.applyL(ArraySuper())($.applyR(function (_) { return ArrayMixin()(_); }))(function (_) { return _; });
        })();
        var cloneArray = function () { return ArrayThunk(); };
        cloneArray = function () {
            var NextArray = ArrayThunk();
            var callMethod = NextArray.prototype.Array;
            $.Class.clone(Array, NextArray);
            NextArray.prototype.Array = callMethod;
            return NextArray;
        };
        Array.static = Array.prototype.Array.static;
        Array.static.static = Array.static;
        Array.static.ES6 = Array;
        Array.static.clone = cloneArray;
        $.initializeProperties(Array.static, Array);
        return Array;
    });
    var ArrayThunk = Array;
    Array.Super = (function () {
        return $.applyL(new $.Class(function (array) {
            if (array === void 0) { array = []; }
            this.ctorArgs = function () { return [array]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var ArraySuper = Array.Super;
    var Static = Array().static;
    $.initializeProperties(Static, Array);
    return Array;
})();
exports.Array = Array;
exports.default = Array;
var newArray = (function (thisArg, array) {
    return new (thisArg.constructor /* || Array<T0>()*/)(array);
});
