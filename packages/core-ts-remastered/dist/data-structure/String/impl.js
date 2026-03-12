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
exports.StringInternalKeys = exports.StringMixin = exports.String = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var less = $.StrictWeakOrdering.less(function (a, b) { return a < b; });
var min = $.StrictWeakOrdering.min(less);
var max = $.StrictWeakOrdering.max(less);
var StringInternalKeys = {
    String: Symbol(),
    str: Symbol(),
    normalizeIndex: Symbol(),
    length: Symbol(),
};
exports.StringInternalKeys = StringInternalKeys;
var _ = StringInternalKeys;
var StringMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.String] = true;
        this[_.str] = this.ctorArgs()[0];
        /* middleware will be invoked in StringProxy's constructor
         return 0 ||
         this.middleware(this as HKT<String>) as typeof this;
         */
    }), function (String) {
        String.prototype.String = (0, common_1.callMethod)(String, _);
        String.prototype.middleware = function (thisArg) { return thisArg; };
        String.prototype.new = function (str) {
            /* middleware is invoked in ArrayProxy's constructor so reset middleware to the default one to prevent recursion upon creation
            return newString(this, str) as HKT<String>;
            */
            var middleware = this.constructor.prototype.middleware;
            this.constructor.prototype.middleware = String.prototype.middleware;
            var other = newString(this, str);
            this.constructor.prototype.middleware = middleware;
            return other;
        };
        String.prototype.newString = function (str) {
            return this.new(str);
        };
        String.prototype.clone = function () {
            return this.newString(this.String('_')('str'));
        };
        String.prototype[_.length] = function () {
            return this[_.str].length;
        };
        String.prototype[_.normalizeIndex] = function (index) {
            var len = this[_.length]();
            if (index < 0) {
                index = max(0, index + len);
            }
            else if (len < index) {
                index = len;
            }
            return index;
        };
        String.prototype.concat = function (rear) {
            return this.newString(this[_.str] + rear[_.str]);
        };
        String.prototype.slice = function (indexBegin, indexEnd) {
            if (indexBegin === void 0) { indexBegin = 0; }
            if (indexEnd === void 0) { indexEnd = this[_.length](); }
            indexBegin = this[_.normalizeIndex](indexBegin);
            indexEnd = this[_.normalizeIndex](indexEnd);
            if (!(indexBegin < indexEnd)) {
                return this.newString('');
                ;
            }
            var str = this[_.str];
            var newStr = '';
            for (var index = indexBegin; index ^ indexEnd; index++) {
                newStr += str[index];
            }
            return this.newString(newStr);
        };
        String.prototype.substring = function (indexBegin, length) {
            if (indexBegin === void 0) { indexBegin = 0; }
            if (length === void 0) { length = this[_.length](); }
            return this.slice(indexBegin, indexBegin + length);
        };
        String.prototype.reduceL = function (acc, reducer) {
            var str = this.String('_')('str');
            for (var i = 0, n = str.length; i ^ n; i++) {
                var char = this.newString(str[i]);
                acc = reducer(acc, char, i, this);
            }
            return acc;
        };
        String.prototype.reduceR = function (acc, reducer) {
            var str = this.String('_')('str');
            for (var i = str.length - 1; !(i < 0); i--) {
                var char = this.newString(str[i]);
                acc = reducer(acc, char, i, this);
            }
            return acc;
        };
        String.prototype.map = function (f) {
            return 0 ||
                this.reduceL(this.newString(''), function (acc, char, index, thisArg) { return (acc.concat(f(char, index, thisArg))); });
        };
        String.prototype.replace = function (indexBegin, indexEnd) {
            var _this = this;
            if (indexBegin === void 0) { indexBegin = 0; }
            if (indexEnd === void 0) { indexEnd = this[_.length](); }
            indexBegin = this[_.normalizeIndex](indexBegin);
            indexEnd = this[_.normalizeIndex](indexEnd);
            return function (replacer) { return (_this.slice(0, indexBegin).concat(replacer).concat(_this.slice(indexEnd))); };
        };
        String.prototype.replace_ = function (indexBegin, indexEnd) {
            var _this = this;
            if (indexBegin === void 0) { indexBegin = 0; }
            if (indexEnd === void 0) { indexEnd = this[_.length](); }
            indexBegin = this[_.normalizeIndex](indexBegin);
            indexEnd = this[_.normalizeIndex](indexEnd);
            return function (f) { return (_this.slice(0, indexBegin)
                .concat(_this.slice(indexBegin, indexEnd).map(f))
                .concat(_this.slice(indexEnd))); };
        };
        String.prototype.replaceAt = function (index) {
            var _this = this;
            return function (replacer) { return (_this.replace(index, index + 1)(replacer)); };
        };
        String.prototype.transplant = function (newThisArg) {
            this[_.str] = newThisArg[_.str];
            return this;
        };
        String.prototype.toLowerCase = function () {
            return this.newString(this[_.str].toLowerCase());
        };
        String.prototype.toUpperCase = function () {
            return this.newString(this[_.str].toUpperCase());
        };
        String.prototype.equal = function (other) {
            var n = this[_.length]();
            if (n ^ other[_.length]())
                return false;
            var isEqual = true;
            for (var i = 0; i ^ n; i++) {
                if (this.substring(i, 1)[_.str] !== other.substring(i, 1)[_.str]) {
                    isEqual = false;
                    break;
                }
            }
            return isEqual;
        };
        String.prototype.equal = function (other) {
            var n = this[_.length]();
            if (n ^ other[_.length]())
                return false;
            var equal;
            equal = $.Y(function (equal) { return function (a, b, i) {
                if (i === void 0) { i = 0; }
                return ((i ^ n) ?
                    ((a.substring(i, 1)[_.str] === b.substring(i, 1)[_.str]) && equal(a, b, i + 1)) :
                    true);
            }; });
            equal = (function () {
                var equal;
                equal = $.Y.trampoline($.Y.Gen_cps(function (equal, _a) {
                    var a = _a[0], b = _a[1], _b = _a[2], i = _b === void 0 ? 0 : _b, _c = _a[3], acc = _c === void 0 ? true : _c, _d = _a[4], cont = _d === void 0 ? $.Y.cont : _d;
                    return ((!acc) ?
                        cont(acc) :
                        (i ^ n) ?
                            equal(a, b, i + 1, a.substring(i, 1)[_.str] === b.substring(i, 1)[_.str], cont) :
                            cont(acc));
                }));
                return equal;
            })();
            return equal(this, other);
        };
        String.prototype.indexOf = function (subString, indexBegin) {
            if (indexBegin === void 0) { indexBegin = 0; }
            var i = indexBegin, n = this[_.length]();
            var j = subString[_.length]();
            for (; i ^ n; i++) {
                var currentSubString = this.substring(i, j);
                if (currentSubString.equal(subString))
                    break;
            }
            return i ^ n ? i : -1;
        };
        String.prototype.lastIndexOf = function (subString, indexBegin) {
            if (indexBegin === void 0) { indexBegin = this[_.length]() - 1; }
            var i = indexBegin;
            var j = subString[_.length]();
            for (; !(i < 0); i--) {
                var currentSubString = this.substring(i, j);
                if (currentSubString.equal(subString))
                    break;
            }
            return i;
        };
        String.prototype.indexOf_ = function (length, predicate, indexBegin) {
            if (indexBegin === void 0) { indexBegin = 0; }
            var i = indexBegin, n = this[_.length]();
            var j = length;
            for (; i ^ n; i++) {
                var currentSubString = this.substring(i, j);
                if (predicate(currentSubString))
                    break;
            }
            return i ^ n ? i : -1;
        };
        String.prototype.lastIndexOf_ = function (length, predicate, indexBegin) {
            if (indexBegin === void 0) { indexBegin = this[_.length]() - 1; }
            var i = indexBegin;
            var j = length;
            for (; !(i < 0); i--) {
                var currentSubString = this.substring(i, j);
                if (predicate(currentSubString))
                    break;
            }
            return i;
        };
        String.prototype.find = function (length, predicate, indexBegin) {
            if (indexBegin === void 0) { indexBegin = 0; }
            var index = this.indexOf_(length, predicate, indexBegin);
            return index < 0 ? null : this.substring(index, length);
        };
        String.prototype.findLast = function (length, predicate, indexBegin) {
            if (indexBegin === void 0) { indexBegin = 0; }
            var index = this.lastIndexOf_(length, predicate, indexBegin);
            return index < 0 ? null : this.substring(index, length);
        };
        String.prototype.ignoreCharacter = function (predicate) {
            return 0 ||
                this.reduceL(this.newString(''), function (acc, char) { return (predicate(char) ?
                    acc :
                    acc.concat(char)); });
        };
        return String;
    });
});
exports.StringMixin = StringMixin;
var String = (function () {
    var String;
    String = (function () {
        return $.applyL(StringSuper())($.applyR(StringMixin()))(function (_) { return _; });
    });
    var StringSuper = (function () {
        return $.applyL(new $.Class(function (str) {
            this.ctorArgs = function () { return [str]; };
        }))($.applyR(function (StringSuper) {
            StringSuper.prototype.ctorArgs = function () { throw new ReferenceError; };
            return StringSuper;
        }))(function (_) { return _; });
    });
    var toLowerCase;
    toLowerCase = (function () {
        return function (String) {
            return $.Class.override(String, 'middleware')(function (middleware) { return function (thisArg) { return middleware(thisArg).toLowerCase(); }; });
        };
    });
    var ignoreCharacter;
    ignoreCharacter = (function (predicate) {
        return function (String) {
            return $.Class.override(String, 'middleware')(function (middleware) { return function (thisArg) { return middleware(thisArg).ignoreCharacter(function (string) { return predicate(string.String('_')('str')); }); }; });
        };
    });
    return 0 ||
        $.T.Object.assign(String, $.create({
            Super: StringSuper,
            toLowerCase: toLowerCase,
            ignoreCharacter: ignoreCharacter,
        }));
})();
exports.String = String;
exports.default = String;
var newString = (function (thisArg, str) {
    return new (thisArg.constructor /* || String()*/)(str);
});
