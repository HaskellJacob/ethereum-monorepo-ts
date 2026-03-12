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
exports.$ArraySymbols = exports.$ArrayMixin = exports.$Array = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var trampoline_1 = require("lib/trampoline");
var impl_1 = require("lib/primitive/Fluent/impl");
var ordering_1 = require("lib/ordering");
var min = ordering_1.StrictWeakOrdering.min(ordering_1.StrictWeakOrdering.less);
var $ArraySymbols = {
    Array: Symbol('Array T0'),
    T0: Symbol('T0'),
};
exports.$ArraySymbols = $ArraySymbols;
var _ = $ArraySymbols;
var $Array = (function () {
    var $Array = (function () {
        return (0, common_1.$applyL)($ArraySuper())((0, common_1.$applyR)(function (_) { return (0, impl_1.$Fluent_1_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return $ArrayMixin()(_); }))(function (_) { return _; });
    });
    var $ArraySuper = (function () {
        return (0, common_1.$applyL)(new class_1.$Class(function (array) {
            if (array === void 0) { array = []; }
            this[_.array] = array;
        }))((0, common_1.$applyR)(function ($ArraySuper) {
            $ArraySuper.prototype.array = function () {
                return this[_.array];
            };
            $ArraySuper.prototype.new$Array = function (array) {
                if (array === void 0) { array = []; }
                return new ($Array())(array);
            };
            return $ArraySuper;
        }))(function (_) { return _; });
    });
    return TP.Object.assign($Array, {
        Super: $ArraySuper,
    });
})();
exports.$Array = $Array;
var $ArrayMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.Array] = true;
        this[_.array] = this.array();
        this.array = function () {
            return this[_.array];
        };
    }), function ($Array) {
        $Array.prototype.$Array = function (key) {
            return this[_[key]];
        };
        $Array.prototype.reduceL = function (acc, fReduce) {
            var array = this.$Array('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                acc = fReduce(acc, array[i], i, this);
            }
            return acc;
        };
        $Array.prototype.reduceR = function (acc, fReduce) {
            var array = this.$Array('array');
            for (var i = array.length - 1; !(i < 0); i--) {
                acc = fReduce(acc, array[i], i, this);
            }
            return acc;
        };
        $Array.prototype.map = function (fMap) {
            return this.reduceL(this.new$Array(), function (acc, value, index, thisArg) {
                acc.push(fMap(value, index, thisArg));
                return acc;
            });
        };
        $Array.prototype.forEach = function (callback) {
            this.reduceL(undefined, function (_, value, index, thisArg) {
                callback(value, index, thisArg);
                return _;
            });
        };
        $Array.prototype.some = function (predicate) {
            var array = this.$Array('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                if (predicate(array[i], i, this)) {
                    return true;
                }
            }
            return false;
        };
        $Array.prototype.every = function (predicate) {
            var array = this.$Array('array');
            for (var i = 0, n = array.length; i ^ n; i++) {
                if (!predicate(array[i], i, this)) {
                    return false;
                }
            }
            return true;
        };
        $Array.prototype.push = function () {
            var values = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                values[_i] = arguments[_i];
            }
            var array = this.$Array('array');
            var prevLen = array.length;
            this.new$Array(values).forEach(function (value) {
                array.push(value);
            });
            return array.length - prevLen;
        };
        $Array.prototype.findIndex = function (predicate) {
            var thisArg = this;
            var array = this.$Array('array');
            var findIndex = (0, trampoline_1.$trampoline)(function (findIndex, i) {
                if (i === void 0) { i = 0; }
                var value = array[i];
                return !(i ^ array.length) ? i : predicate(value, i, thisArg) ? i : findIndex(i + 1);
            });
            var i = findIndex();
            return i ^ array.length ? i : -1;
        };
        $Array.prototype.find = function (predicate) {
            var i = this.findIndex(function (value, index, thisArg) { return predicate(value, index, thisArg); });
            var array = this.$Array('array');
            return i == -1 || !(i < array.length) ? undefined : array[i];
        };
        $Array.prototype.slice = function (indexBegin, indexEnd) {
            var _this = this;
            if (indexBegin === void 0) { indexBegin = 0; }
            if (indexEnd === void 0) { indexEnd = this.$Array('array').length; }
            var array = this.$Array('array');
            while ((indexBegin >> 31) & 1) {
                indexBegin += array.length;
            }
            while ((indexEnd >> 31) & 1) {
                indexEnd += array.length;
            }
            if (indexEnd < indexBegin) {
                throw new Error("The range is invalid for indexBegin=".concat(indexBegin, " and indexEnd=").concat(indexEnd, "."));
            }
            var thisArg = this;
            var slice = (0, trampoline_1.$trampoline)(function (slice, index, acc) {
                if (index === void 0) { index = indexBegin; }
                if (acc === void 0) { acc = _this.new$Array(); }
                return (index ^ indexEnd ?
                    slice(index + 1, acc.fluent(acc.push)(array[index])) :
                    acc);
            });
            return slice();
        };
        $Array.prototype.shiftN = function (offset) {
            var array = this.$Array('array');
            var n = 0;
            if (0 < offset) {
                n = min(array.length, offset);
            }
            else if (offset < 0) {
                n = min(array.length, -offset);
            }
            var shiftedArray = []; // test
            if (0 < offset) {
                shiftedArray = this.new$Array(array).slice(0, n).array();
                for (var i = n, iEnd = array.length; i < iEnd; i++) {
                    array[i - n] = array[i];
                }
            }
            else if (offset < 0) {
                shiftedArray = this.new$Array(array).slice(-n).array();
                /*for (let i = array.length - 1 - n; !(i < n); i--) {
                  array[i + n] = array[i];
                }*/
            }
            array.length -= n;
            return this.new$Array(shiftedArray);
        };
        $Array.prototype.splice = function (indexBegin, removeCount) {
            var values = [];
            for (var _i = 2; _i < arguments.length; _i++) {
                values[_i - 2] = arguments[_i];
            }
            var thisArg = this;
            var array = this.$Array('array');
            while ((indexBegin >> 31) & 1) {
                indexBegin += array.length;
            }
            if (indexBegin > array.length) {
                indexBegin = array.length;
            }
            if (removeCount < 0) {
                throw new Error("Arguments are invalid for removeCount=".concat(removeCount, "."));
            }
            var valuesRemoved = this.new$Array();
            for (var i = indexBegin, n = array.length; i < n; i++) {
                var iOffset = i - indexBegin;
                if (iOffset < values.length) {
                    if (iOffset < removeCount) {
                        valuesRemoved.$Array('array')[iOffset] = array[i];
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
                                valuesRemoved.$Array('array')[iOffset + j] = array[i + j];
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
            return valuesRemoved;
        };
        $Array.prototype.join = function (separator) {
            if (separator === void 0) { separator = ''; }
            return this.reduceL('', function (acc, value, i) { return i ? "".concat(acc).concat(separator).concat(value) : "".concat(value); });
        };
        $Array.prototype.equal = function (other, valueWiseEqual) {
            if (valueWiseEqual === void 0) { valueWiseEqual = function (value0, value1) { return value0 === value1; }; }
            var thisArray = this.$Array('array');
            var otherArray = other.$Array('array');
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
        $Array.prototype.reverse = function () {
            var array = this.$Array('array');
            for (var i = 0, iEnd = array.length >> 1, n = array.length - 1; i ^ iEnd; i++) {
                var tmp = array[i];
                array[i] = array[n - i];
                array[n - i] = tmp;
            }
            return this;
        };
        $Array.prototype.toString = function () {
            return this.$Array('array').toString();
        };
        $Array.prototype.deleteAt = function (index) {
            delete this.array()[index];
        };
        return $Array;
    });
});
exports.$ArrayMixin = $ArrayMixin;
