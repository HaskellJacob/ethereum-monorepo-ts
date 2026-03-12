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
exports.BigInteger = void 0;
var $ = __importStar(require("lib/$1"));
// Base-10 speedup hacks in parse, toString, exp10 and log functions
// require base to be a power of 10. 10^7 is the largest such power
// that won't cause a precision loss when digits are multiplied.
var BigInteger_base = 100;
var BigInteger_base_log10 = 2;
var BigIntegerInternalKeys = {
    BigInteger: Symbol(),
    d: Symbol(),
    s: Symbol(),
};
var _ = BigIntegerInternalKeys;
var BigInteger;
exports.BigInteger = BigInteger = (function () {
    var isBigInteger;
    isBigInteger = function (target) { return (target !== undefined && target !== null && target[_.BigInteger] === true); };
    var parse;
    parse = function (s, base) {
        if (base === void 0) { base = 10; }
        if (typeof s === 'string') {
            var parts = new RegExp('^([+\\-]?)?([0-9a-z]*)(?:\\.\\d*)?$', 'i').exec(s);
            if (parts) {
                var sign = parts[1] || "+";
                var digits = parts[2] || "";
                return 0 ||
                    $.applyL({
                        // Get the sign (we know it's not zero)
                        sign: (sign === "-") ? -1 : 1,
                        // Strip leading zeros, and convert to array
                        digits: digits.replace(/^0+/, "").split(""),
                        base: BigInteger_.small[base],
                    })(function (_a) {
                        var sign = _a.sign, digits = _a.digits, base = _a.base;
                        if (digits.length === 0) {
                            return BigInteger_.ZERO;
                        }
                        var d = BigInteger_.ZERO;
                        var small = BigInteger_.small;
                        for (var i = 0; i < digits.length; i++) {
                            d = d.multiply(base).add(small[parseInt(digits[i], 36)]);
                        }
                        return new BigInteger(d[_.d], sign);
                    });
            }
            throw new Error;
        }
        return parse("".concat(s), base);
    };
    var BigInteger_;
    BigInteger_ = (function () {
        var BigInteger = new $.Class(function (n, base) {
            if (base === void 0) { base = 10; }
            if (isBigInteger(n)) {
                return n;
            }
            return parse(n, base);
        });
        return BigInteger;
    })();
    var BigInteger = new $.Class(function (d, s) {
        if (d === void 0) { d = []; }
        if (s === void 0) { s = 1; }
        while (d.length && !d[d.length - 1]) {
            --d.length;
        }
        this[_.BigInteger] = true;
        this[_.d] = d;
        this[_.s] = d.length ? s : 0;
    });
    BigInteger_._ = BigInteger;
    BigInteger_.is = isBigInteger;
    BigInteger_.base = BigInteger_base;
    BigInteger_.base_log10 = BigInteger_base_log10;
    BigInteger_.ZERO = new BigInteger([], 0);
    BigInteger_.ONE = new BigInteger([1], 1);
    BigInteger_.M_ONE = new BigInteger(BigInteger_.ONE[_.d], -1);
    // Used for parsing/radix conversion
    BigInteger_.digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    BigInteger_.small = [BigInteger_.ZERO, BigInteger_.ONE];
    for (var i = 2; i ^ 37; i++) {
        BigInteger_.small.push(new BigInteger([i], 1));
    }
    BigInteger.prototype.valueOf = function () {
        return parseInt(this.toString(), 10);
    };
    BigInteger.prototype.identity = function () {
        return new BigInteger(this[_.d].slice(), this[_.s]);
    };
    BigInteger.prototype.toString = function (base) {
        if (base === void 0) { base = 10; }
        if (base < 2 || base > 36) {
            throw new Error("illegal radix " + base + ".");
        }
        if (this[_.s] === 0) {
            return "0";
        }
        if (base === 10) {
            var str = this[_.s] < 0 ? "-" : "";
            str += this[_.d][this[_.d].length - 1].toString();
            for (var i = this[_.d].length - 2; i >= 0; i--) {
                var group = this[_.d][i].toString();
                while (group.length < BigInteger_.base_log10)
                    group = '0' + group;
                str += group;
            }
            return str;
        }
        else {
            var numerals = BigInteger_.digits;
            var base_ = BigInteger_.small[base];
            var sign = this[_.s];
            var n = this.abs();
            var digits = [];
            var digit;
            while (n[_.s] !== 0) {
                var divmod = n.divRem(base_);
                n = divmod[0];
                digit = divmod[1];
                // TODO: This could be changed to unshift instead of reversing at the end.
                // Benchmark both to compare speeds.
                digits.push(numerals[digit.valueOf()]);
            }
            return (sign < 0 ? "-" : "") + digits.reverse().join("");
        }
    };
    BigInteger.prototype.add = function (rhs) {
        if (this[_.s] === 0) {
            return new BigInteger_(rhs);
        }
        rhs = new BigInteger_(rhs);
        if (rhs[_.s] === 0) {
            return this;
        }
        if (this[_.s] !== rhs[_.s]) {
            rhs = rhs.negate();
            return this.subtract(rhs);
        }
        var a = this[_.d];
        var b = rhs[_.d];
        var al = a.length;
        var bl = b.length;
        var sum = new Array(Math.max(al, bl) + 1);
        var size = Math.min(al, bl);
        var carry = 0;
        var digit;
        for (var i = 0; i < size; i++) {
            digit = a[i] + b[i] + carry;
            sum[i] = digit % BigInteger_.base;
            carry = (digit / BigInteger_.base) | 0;
        }
        if (bl > al) {
            a = b;
            al = bl;
        }
        for (i = size; carry && i < al; i++) {
            digit = a[i] + carry;
            sum[i] = digit % BigInteger_.base;
            carry = (digit / BigInteger_.base) | 0;
        }
        if (carry) {
            sum[i] = carry;
        }
        for (; i < al; i++) {
            sum[i] = a[i];
        }
        return new BigInteger(sum, this[_.s]);
    };
    BigInteger.prototype.plus
        = BigInteger.prototype.add;
    BigInteger.prototype.negate = function () {
        return new BigInteger(this[_.d], (-this[_.s]) | 0);
    };
    BigInteger.prototype.abs = function () {
        return (this[_.s] < 0) ? this.negate() : this;
    };
    BigInteger.prototype.subtract = function (rhs) {
        if (this[_.s] === 0) {
            return new BigInteger_(rhs).negate();
        }
        rhs = new BigInteger_(rhs);
        if (rhs[_.s] === 0) {
            return this.identity();
        }
        if (this[_.s] !== rhs[_.s]) {
            rhs = rhs.negate();
            return this.add(rhs);
        }
        var m = this;
        // negative - negative => -|a| - -|b| => -|a| + |b| => |b| - |a|
        if (this[_.s] < 0) {
            m = new BigInteger(rhs[_.d], 1);
            rhs = new BigInteger(this[_.d], 1);
        }
        // Both are positive => a - b
        var sign = m.compareAbs(rhs);
        if (sign === 0) {
            return BigInteger_.ZERO;
        }
        else if (sign < 0) {
            // swap m and n
            var t = rhs;
            rhs = m;
            m = t;
        }
        // a > b
        var a = m[_.d];
        var b = rhs[_.d];
        var al = a.length;
        var bl = b.length;
        var diff = new Array(al); // al >= bl since a > b
        var borrow = 0;
        var i;
        for (i = 0; i < bl; i++) {
            var digit = a[i] - borrow - b[i];
            if (digit < 0) {
                digit += BigInteger_.base;
                borrow = 1;
            }
            else {
                borrow = 0;
            }
            diff[i] = digit;
        }
        for (i = bl; i < al; i++) {
            var digit = a[i] - borrow;
            if (digit < 0) {
                digit += BigInteger_.base;
            }
            else {
                diff[i++] = digit;
                break;
            }
            diff[i] = digit;
        }
        for (; i < al; i++) {
            diff[i] = a[i];
        }
        return new BigInteger(diff, sign);
    };
    BigInteger.prototype.minus
        = BigInteger.prototype.sub
            = BigInteger.prototype.subtract;
    BigInteger.prototype.multiply = function (rhs) {
        // TODO: Consider adding Karatsuba multiplication for large numbers
        if (this[_.s] === 0) {
            return BigInteger_.ZERO;
        }
        rhs = new BigInteger_(rhs);
        if (rhs[_.s] === 0) {
            return BigInteger_.ZERO;
        }
        if (this.isUnit()) {
            if (this[_.s] < 0) {
                return rhs.negate();
            }
            return rhs;
        }
        if (rhs.isUnit()) {
            if (rhs[_.s] < 0) {
                return this.negate();
            }
            return this;
        }
        if (this === rhs) {
            return this.square();
        }
        var r = (this[_.d].length >= rhs[_.d].length);
        var a = (r ? this : rhs)[_.d]; // a will be longer than b
        var b = (r ? rhs : this)[_.d];
        var al = a.length;
        var bl = b.length;
        var pl = al + bl;
        var partial = new Array(pl);
        var i, j;
        for (i = 0; i < pl; i++) {
            partial[i] = 0;
        }
        var carry = 0;
        for (i = 0; i < bl; i++) {
            var bi = b[i];
            var jlimit = al + i;
            var digit = void 0;
            for (j = i; j < jlimit; j++) {
                digit = partial[j] + bi * a[j - i] + carry;
                carry = (digit / BigInteger_.base) | 0;
                partial[j] = (digit % BigInteger_.base) | 0;
            }
            if (carry) {
                digit = partial[j] + carry;
                carry = (digit / BigInteger_.base) | 0;
                partial[j] = digit % BigInteger_.base;
            }
        }
        return new BigInteger(partial, this[_.s] * rhs[_.s]);
    };
    BigInteger.prototype.multiplyKaratsuba = function (rhs) {
        rhs = new BigInteger_(rhs);
        var multiplyKaratsuba = function (x, y) {
            var n = x.length().max(y.length());
            if (n.lte(BigInteger_.small[3])) {
                return x.multiply(y);
            }
            /*console.log({
              x: x.toString(),
              y: y.toString(),
            });*/
            n = n.div(BigInteger_.small[2]);
            var a = x.lowerBits(n);
            var b = x.higherBits(n);
            var c = y.lowerBits(n);
            var d = y.higherBits(n);
            var ac = multiplyKaratsuba(a, c);
            var bd = multiplyKaratsuba(b, d);
            var abcd = multiplyKaratsuba(a.add(b), c.add(d));
            var product = ac;
            product = product.add(abcd.subtract(ac).subtract(bd).shiftLeft(n));
            product = product.add(bd.shiftLeft(n.multiply(BigInteger_.small[2])));
            return product;
        };
        return multiplyKaratsuba(this, rhs);
    };
    BigInteger.prototype.times
        = BigInteger.prototype.mul
            = BigInteger.prototype.multiplyKaratsuba;
    // This is slightly faster than regular multiplication, since it removes the
    // duplicated multiplcations.
    BigInteger.prototype.square = function () {
        // Normally, squaring a 10-digit number would take 100 multiplications.
        // Of these 10 are unique diagonals, of the remaining 90 (100-10), 45 are repeated.
        // This procedure saves (N*(N-1))/2 multiplications, (e.g., 45 of 100 multiplies).
        // Based on code by Gary Darby, Intellitech Systems Inc., www.DelphiForFun.org
        if (this[_.s] === 0) {
            return BigInteger_.ZERO;
        }
        if (this.isUnit()) {
            return BigInteger_.ONE;
        }
        var digits = this[_.d];
        var length = digits.length;
        var imult1 = new Array(length + length + 1);
        var product, carry, k;
        var i;
        // Calculate diagonal
        for (i = 0; i < length; i++) {
            k = i * 2;
            product = digits[i] * digits[i];
            carry = (product / BigInteger_.base) | 0;
            imult1[k] = product % BigInteger_.base;
            imult1[k + 1] = carry;
        }
        // Calculate repeating part
        for (i = 0; i < length; i++) {
            carry = 0;
            k = i * 2 + 1;
            for (var j = i + 1; j < length; j++, k++) {
                product = digits[j] * digits[i] * 2 + imult1[k] + carry;
                carry = (product / BigInteger_.base) | 0;
                imult1[k] = product % BigInteger_.base;
            }
            k = length + i;
            var digit = carry + imult1[k];
            carry = (digit / BigInteger_.base) | 0;
            imult1[k] = digit % BigInteger_.base;
            imult1[k + 1] += carry;
        }
        return new BigInteger(imult1, 1);
    };
    // Throws an exception if n is outside of (-BigInteger.base, -1] or
    // [1, BigInteger.base).  It's not necessary to call this, since the
    // other division functions will call it if they are able to.
    BigInteger.prototype.divRemSmall = function (n) {
        var r;
        n = +n;
        if (n === 0) {
            throw new Error("Divide by zero");
        }
        var n_s = n < 0 ? -1 : 1;
        var sign = this[_.s] * n_s;
        n = Math.abs(n);
        if (n < 1 || n >= BigInteger_.base) {
            throw new Error("Argument out of range");
        }
        if (this[_.s] === 0) {
            return [BigInteger_.ZERO, BigInteger_.ZERO];
        }
        if (n === 1 || n === -1) {
            return [(sign === 1) ? this.abs() : new BigInteger(this[_.d], sign), BigInteger_.ZERO];
        }
        // 2 <= n < BigInteger_base
        // divide a single digit by a single digit
        if (this[_.d].length === 1) {
            var q = new BigInteger([(this[_.d][0] / n) | 0], 1);
            r = new BigInteger([(this[_.d][0] % n) | 0], 1);
            if (sign < 0) {
                q = q.negate();
            }
            if (this[_.s] < 0) {
                r = r.negate();
            }
            return [q, r];
        }
        var digits = this[_.d].slice();
        var quot = new Array(digits.length);
        var part = 0;
        var diff = 0;
        var i = 0;
        var guess;
        while (digits.length) {
            part = part * BigInteger_.base + digits[digits.length - 1];
            if (part < n) {
                quot[i++] = 0;
                digits.pop();
                diff = BigInteger_.base * diff + part;
                continue;
            }
            /*if (part === 0) {
              guess = 0;
            }
            else {
              guess = (part / n) | 0;
            }*/
            guess = (part / n) | 0;
            var check = n * guess;
            diff = part - check;
            quot[i++] = guess;
            /*if (!guess) {
              digits.pop();
              continue;
            }*/
            digits.pop();
            part = diff;
        }
        r = new BigInteger([diff], 1);
        if (this[_.s] < 0) {
            r = r.negate();
        }
        return [new BigInteger(quot.reverse(), sign), r];
    };
    BigInteger.prototype.divRem = function (rhs) {
        rhs = new BigInteger_(rhs);
        if (rhs[_.s] === 0) {
            throw new Error("Divide by zero");
        }
        if (this[_.s] === 0) {
            return [BigInteger_.ZERO, BigInteger_.ZERO];
        }
        if (rhs[_.d].length === 1) {
            return this.divRemSmall(rhs[_.s] * rhs[_.d][0]);
        }
        // Test for easy cases -- |n1| <= |n2|
        switch (this.compareAbs(rhs)) {
            case 0: // n1 == n2
                return [this[_.s] === rhs[_.s] ? BigInteger_.ONE : BigInteger_.M_ONE, BigInteger_.ZERO];
            case -1: // |n1| < |n2| 
                return [BigInteger_.ZERO, this.identity()];
        }
        var sign = this[_.s] * rhs[_.s];
        var a = rhs.abs();
        var b_digits = this[_.d];
        var b_index = b_digits.length;
        var quot = [];
        var guess;
        var part = new BigInteger([], 0);
        while (b_index) {
            part[_.d].unshift(b_digits[--b_index]);
            part = new BigInteger(part[_.d], 1);
            if (part.compareAbs(rhs) < 0) {
                quot.push(0);
                continue;
            }
            if (part[_.s] === 0) {
                guess = 0;
            }
            else {
                var xlen = part[_.d].length, ylen = a[_.d].length;
                var highx = part[_.d][xlen - 1] * BigInteger_.base + part[_.d][xlen - 2];
                var highy = a[_.d][ylen - 1] * BigInteger_.base + a[_.d][ylen - 2];
                if (part[_.d].length > a[_.d].length) {
                    // The length of part._d can either match a._d length,
                    // or exceed it by one.
                    highx = (highx + 1) * BigInteger_.base;
                }
                guess = Math.ceil(highx / highy);
            }
            do {
                var check = a.multiplySingleDigit(guess);
                if (check.compareAbs(part) <= 0) {
                    break;
                }
                guess--;
            } while (guess);
            quot.push(guess);
            if (!guess) {
                continue;
            }
            var diff = part.subtract(check);
            part[_.d] = diff[_.d].slice();
        }
        return [new BigInteger(quot.reverse(), sign), new BigInteger(part[_.d], this[_.s])];
    };
    BigInteger.prototype.divMod = BigInteger.prototype.divRem;
    BigInteger.prototype.div = function (divisor) {
        return this.divMod(divisor)[0];
    };
    BigInteger.prototype.mod = function (divisor) {
        return this.divMod(divisor)[1];
    };
    BigInteger.prototype.quotient = BigInteger.prototype.div;
    BigInteger.prototype.remainder = BigInteger.prototype.mod;
    // Multiply a BigInteger by a single-digit native number
    // Assumes that this and n are >= 0
    // This is not really intended to be used outside the library itself
    BigInteger.prototype.multiplySingleDigit = function (n) {
        if (n === 0 || this[_.s] === 0) {
            return BigInteger_.ZERO;
        }
        if (n === 1) {
            return this;
        }
        var digit;
        if (this[_.d].length === 1) {
            digit = this[_.d][0] * n;
            if (digit >= BigInteger_.base) {
                return new BigInteger([(digit % BigInteger_.base) | 0, (digit / BigInteger_.base) | 0], 1);
            }
            return new BigInteger([digit], 1);
        }
        if (n === 2) {
            return this.add(this);
        }
        if (this.isUnit()) {
            return new BigInteger([n], 1);
        }
        var a = this[_.d];
        var al = a.length;
        var pl = al + 1;
        var partial = new Array(pl);
        for (var i = 0; i < pl; i++) {
            partial[i] = 0;
        }
        var carry = 0;
        for (var j = 0; j < al; j++) {
            digit = n * a[j] + carry;
            carry = (digit / BigInteger_.base) | 0;
            partial[j] = (digit % BigInteger_.base) | 0;
        }
        if (carry) {
            partial[j] = carry;
        }
        return new BigInteger(partial, 1);
    };
    BigInteger.prototype.compareAbs = function (rhs) {
        if (this === rhs) {
            return 0;
        }
        if (!(BigInteger_.is(rhs))) {
            rhs = new BigInteger_(rhs);
        }
        if (this[_.s] === 0) {
            return (rhs[_.s] !== 0) ? -1 : 0;
        }
        if (rhs[_.s] === 0) {
            return 1;
        }
        var l = this[_.d].length;
        var nl = rhs[_.d].length;
        if (l < nl) {
            return -1;
        }
        else if (l > nl) {
            return 1;
        }
        var a = this[_.d];
        var b = rhs[_.d];
        for (var i = l - 1; i >= 0; i--) {
            if (a[i] !== b[i]) {
                return a[i] < b[i] ? -1 : 1;
            }
        }
        return 0;
    };
    BigInteger.prototype.compare = function (n) {
        if (this === n) {
            return 0;
        }
        n = new BigInteger_(n);
        if (this[_.s] === 0) {
            return -(n[_.s]);
        }
        if (this[_.s] === n[_.s]) { // both positive or both negative
            var cmp = this.compareAbs(n);
            return cmp * this[_.s];
        }
        else {
            return this[_.s];
        }
    };
    BigInteger.prototype.isUnit = function () {
        return this === BigInteger_.ONE ||
            this === BigInteger_.M_ONE ||
            (this[_.d].length === 1 && this[_.d][0] === 1);
    };
    BigInteger.prototype.lt = function (rhs) {
        return this.compare(rhs) < 0;
    };
    BigInteger.prototype.gt = function (rhs) {
        return this.compare(rhs) > 0;
    };
    BigInteger.prototype.lte = function (rhs) {
        return !(this.gt(rhs));
    };
    BigInteger.prototype.gte = function (rhs) {
        return !(this.lt(rhs));
    };
    BigInteger.prototype.eq = function (rhs) {
        return !(this.lt(rhs)) && !(this.gt(rhs));
    };
    BigInteger.prototype.squareRootBinarySearch = function () {
        var low = BigInteger_.ONE;
        var high = this.identity();
        while (low.lte(high)) {
            var mid = low.add(high).div(BigInteger_.small[2]);
            if (mid.square().gt(this)) {
                high = mid.subtract(BigInteger_.ONE);
            }
            else {
                low = mid.add(BigInteger_.ONE);
            }
        }
        return high;
    };
    BigInteger.prototype.sqrt
        = BigInteger.prototype.squareRoot
            = BigInteger.prototype.squareRootBinarySearch;
    BigInteger.prototype.isEven = function () {
        var digits = this[_.d];
        return this[_.s] === 0 || digits.length === 0 || (digits[0] % 2 === 0);
    };
    BigInteger.prototype.isOdd = function () {
        return !(this.isEven());
    };
    BigInteger.prototype.isPositive = function () {
        return this[_.s] > 0;
    };
    BigInteger.prototype.isNegative = function () {
        return this[_.s] < 0;
    };
    BigInteger.prototype.pow = function (rhs) {
        rhs = new BigInteger_(rhs);
        if (this.isUnit()) {
            if (this[_.s] > 0) {
                return this;
            }
            else {
                return rhs.isOdd() ? this : this.negate();
            }
        }
        if (rhs[_.s] === 0) {
            return BigInteger_.ONE;
        }
        else if (rhs[_.s] < 0) {
            if (this[_.s] === 0) {
                throw new Error("Divide by zero");
            }
            else {
                return BigInteger_.ZERO;
            }
        }
        if (this[_.s] === 0) {
            return BigInteger_.ZERO;
        }
        if (rhs.isUnit()) {
            return this;
        }
        if (rhs.compareAbs(MAX_EXP) > 0) {
            throw new Error("exponent too large in BigInteger.pow");
        }
        var x = this;
        var aux = BigInteger_.ONE;
        var two = BigInteger_.small[2];
        while (rhs.isPositive()) {
            /*console.log({
              x: x.toString(),
              rhs: rhs.toString(),
              aux: aux.toString(),
            })*/
            if (rhs.isOdd()) {
                aux = aux.multiply(x);
                if (rhs.isUnit()) {
                    return aux;
                }
            }
            x = x.square();
            rhs = rhs.quotient(two);
        }
        return aux;
    };
    BigInteger.prototype.modPow = function (exponent, modulus) {
        exponent = new BigInteger_(exponent);
        modulus = new BigInteger_(modulus);
        var result = BigInteger_.ONE;
        var base = this;
        while (exponent.isPositive()) {
            if (exponent.isOdd()) {
                result = result.multiply(base).remainder(modulus);
            }
            exponent = exponent.quotient(BigInteger_.small[2]);
            if (exponent.isPositive()) {
                base = base.square().remainder(modulus);
            }
        }
        return result;
    };
    BigInteger.prototype.shiftLeft = function (offset) {
        offset = new BigInteger_(offset);
        var d = this[_.d];
        var r = [];
        while (!((offset = offset.subtract(BigInteger_.ONE)).isNegative())) {
            r.push(0);
        }
        d = r.concat(d);
        return new BigInteger(d, this[_.s]);
    };
    BigInteger.prototype.shiftRight = function (offset) {
        offset = new BigInteger_(offset);
        var d = this[_.d].slice();
        while (!((offset = offset.subtract(BigInteger_.ONE)).isNegative())) {
            d.pop();
        }
        return new BigInteger(d, this[_.s]);
    };
    BigInteger.prototype.higherBits = function (n) {
        n = new BigInteger_(n);
        return new BigInteger(this[_.d].slice(Number(n.toString())), this[_.s]);
    };
    BigInteger.prototype.lowerBits = function (n) {
        return new BigInteger(this[_.d].slice(0, Number(n.toString())), this[_.s]);
    };
    BigInteger.prototype.length = function () {
        return new BigInteger_(this[_.d].length);
    };
    BigInteger.prototype.max = function (rhs) {
        rhs = new BigInteger_(rhs);
        return 0 ||
            this.lt(rhs) ? rhs : this;
    };
    BigInteger.prototype.min = function (rhs) {
        rhs = new BigInteger_(rhs);
        return 0 ||
            this.lt(rhs) ? this : rhs;
    };
    BigInteger.prototype.increment = function () {
        return this.add(BigInteger_.ONE);
    };
    BigInteger.prototype.inc = BigInteger.prototype.increment;
    BigInteger.prototype.decrement = function () {
        return this.sub(BigInteger_.ONE);
    };
    BigInteger.prototype.dec = BigInteger.prototype.decrement;
    var MAX_EXP = new BigInteger_(0x7FFFFFFF);
    // The largest exponent allowed in pow and exp10 (0x7FFFFFFF or 2147483647)
    BigInteger_.MAX_EXP = MAX_EXP;
    return BigInteger_;
})();
exports.default = BigInteger;
function f0() {
    var a = new BigInteger('133');
    var b = new BigInteger('2002');
    var c = a.add(b);
    var d = c.divRemSmall(3);
    console.log({
        a: a.toString(),
        b: b.toString(),
        c: c.toString(),
        d: [d[0].toString(), d[1].toString()]
    });
}
function f1() {
    var a = new BigInteger('123456789');
    var b = new BigInteger('10000000000');
    var c = new BigInteger('987654321');
    var d = a.multiply(b).add(c);
    var e = d.divRem('12344');
    console.log({
        a: a.toString(),
        b: b.toString(),
        c: c.toString(),
        d: d.toString(),
        e: e.toString(),
    }); // '1234567890987654321'
}
function f2() {
    var a = new BigInteger('738469332');
    var b = new BigInteger('52792');
    var _a = a.divRem(b), c = _a[0], d = _a[1];
    console.log({
        c: c.toString(),
        d: d.toString(),
    });
}
function f3() {
    var a = new BigInteger(53896389781481);
    var b = a.squareRootBinarySearch();
    console.log({
        b: b.toString(),
    });
}
function f4() {
    var a = new BigInteger(4);
    var b = a.pow(5);
    console.log({
        a: a.toString(),
        b: b.toString(),
    });
}
function f5() {
    var a = new BigInteger(4);
    var b = a.modPow(5, 7);
    console.log({
        a: a.toString(),
        b: b.toString(),
    });
}
function f6() {
    var a = new BigInteger('43753446324624375344632462646644134624894375344632462');
    var b = new BigInteger('64664413462489437534463246243753446324624375344632462646644134624894375344632462');
    var c = a.multiplyKaratsuba(b);
    var d = c.div(a);
    var e = c.div(b);
    console.log({
        a: a.toString(),
        e: e.toString(),
        b: b.toString(),
        d: d.toString(),
        c: c.toString(),
    });
}
