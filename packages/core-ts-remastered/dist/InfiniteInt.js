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
exports.BigInt = exports.InfiniteInt = void 0;
var $ = __importStar(require("lib/$1"));
var FiniteInt_1 = require("lib/FiniteInt");
var InfiniteIntInternalKeys = {
    InfiniteInt: Symbol(),
    d: Symbol(),
    s: Symbol(),
};
var _ = InfiniteIntInternalKeys;
var InfiniteInt = (function () {
    var isInfiniteInt;
    isInfiniteInt = function (target) { return (target !== undefined && target !== null && target[_.InfiniteInt] === true); };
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
                        sign: (sign === "-") ? new FiniteInt_1.FiniteInt(-1) : new FiniteInt_1.FiniteInt(1),
                        // Strip leading zeros, and convert to array
                        digits: digits.replace(/^0+/, "").split(""),
                        base: InfiniteInt_.small[base],
                    })(function (_a) {
                        var sign = _a.sign, digits = _a.digits, base = _a.base;
                        if (digits.length === 0) {
                            return InfiniteInt_.zero;
                        }
                        var d = InfiniteInt_.zero;
                        var small = InfiniteInt_.small;
                        for (var i = 0; i < digits.length; i++) {
                            d = d.multiply(base).add(small[parseInt(digits[i], 36)]);
                        }
                        return new InfiniteInt(d[_.d], sign);
                    });
            }
            throw new Error;
        }
        return parse("".concat(s), base);
    };
    var InfiniteInt_;
    InfiniteInt_ = (function () {
        var InfiniteInt = new $.Class(function (n, base) {
            if (base === void 0) { base = 10; }
            if (isInfiniteInt(n)) {
                return n;
            }
            return parse(n, base);
        });
        return InfiniteInt;
    })();
    var InfiniteInt = new $.Class(function (d, s) {
        if (d === void 0) { d = []; }
        if (s === void 0) { s = new FiniteInt_1.FiniteInt(1); }
        while (d.length && (!d[d.length - 1] || d[d.length - 1].isZero())) {
            --d.length;
        }
        this[_.InfiniteInt] = true;
        this[_.d] = d;
        this[_.s] = d.length ? s : new FiniteInt_1.FiniteInt(0);
    });
    InfiniteInt_._ = InfiniteInt;
    InfiniteInt_.is = isInfiniteInt;
    InfiniteInt_.base = new FiniteInt_1.FiniteInt(100);
    InfiniteInt_.base_log10 = new FiniteInt_1.FiniteInt(2);
    InfiniteInt_.zero = new InfiniteInt([], new FiniteInt_1.FiniteInt(0));
    InfiniteInt_.one = new InfiniteInt([new FiniteInt_1.FiniteInt(1)], new FiniteInt_1.FiniteInt(1));
    InfiniteInt_.minusOne = new InfiniteInt(InfiniteInt_.one[_.d], new FiniteInt_1.FiniteInt(-1));
    InfiniteInt_.digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    InfiniteInt_.small = [InfiniteInt_.zero, InfiniteInt_.one];
    for (var i = 2; i ^ 37; i++) {
        InfiniteInt_.small.push(new InfiniteInt([new FiniteInt_1.FiniteInt(i)], new FiniteInt_1.FiniteInt(1)));
    }
    // The largest exponent allowed in pow and exp10 (0x7FFFFFFF or 2147483647)
    InfiniteInt_.maxExp = new FiniteInt_1.FiniteInt(0x7FFFFFFF);
    InfiniteInt.prototype.valueOf = function () {
        return parseInt(this.toString(), 10);
    };
    InfiniteInt.prototype.identity = function () {
        return new InfiniteInt(this[_.d].slice(), this[_.s]);
    };
    InfiniteInt.prototype.toString = function (base) {
        if (base === void 0) { base = 10; }
        if (base < 2 || base > 36) {
            throw new Error("illegal radix " + base + ".");
        }
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return "0";
        }
        if (base === 10) {
            var str = this[_.s].lt(FiniteInt_1.FiniteInt.zero) ? "-" : "";
            str += this[_.d][this[_.d].length - 1].toString();
            for (var i = this[_.d].length - 2; i >= 0; i--) {
                var group = this[_.d][i].toString();
                while (group.length < InfiniteInt_.base_log10.value())
                    group = '0' + group;
                str += group;
            }
            return str;
        }
        else {
            var numerals = InfiniteInt_.digits;
            var base_ = InfiniteInt_.small[base];
            var sign = this[_.s];
            var n = this.abs();
            var digits = [];
            var digit = void 0;
            while (n[_.s].neq(FiniteInt_1.FiniteInt.zero)) {
                var divmod = n.divRem(base_);
                n = divmod[0];
                digit = divmod[1];
                digits.push(numerals[digit.valueOf()]);
            }
            return (sign.lt(FiniteInt_1.FiniteInt.zero) ? "-" : "") + digits.reverse().join("");
        }
    };
    InfiniteInt.prototype.add = function (rhs) {
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return new InfiniteInt_(rhs);
        }
        rhs = new InfiniteInt_(rhs);
        if (rhs[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return this;
        }
        if (this[_.s].neq(rhs[_.s])) {
            rhs = rhs.negate();
            return this.subtract(rhs);
        }
        var a = this[_.d];
        var b = rhs[_.d];
        var al = a.length;
        var bl = b.length;
        var sum = new Array(Math.max(al, bl) + 1);
        var size = Math.min(al, bl);
        var carry = FiniteInt_1.FiniteInt.zero;
        var digit;
        for (var i = 0; i < size; i++) {
            digit = a[i].add(b[i]).add(carry);
            var _a = digit.div(InfiniteInt_.base), q = _a[0], r = _a[1];
            sum[i] = r;
            carry = q;
        }
        if (bl > al) {
            a = b;
            al = bl;
        }
        for (i = size; carry.neq(FiniteInt_1.FiniteInt.zero) && i < al; i++) {
            digit = a[i].add(carry);
            var _b = digit.div(InfiniteInt_.base), q = _b[0], r = _b[1];
            sum[i] = r;
            carry = q;
        }
        if (carry.neq(FiniteInt_1.FiniteInt.zero)) {
            sum[i] = carry;
        }
        for (; i < al; i++) {
            sum[i] = a[i];
        }
        return new InfiniteInt(sum, this[_.s]);
    };
    InfiniteInt.prototype.plus
        = InfiniteInt.prototype.add;
    InfiniteInt.prototype.negate = function () {
        return new InfiniteInt(this[_.d], this[_.s].negate());
    };
    InfiniteInt.prototype.abs = function () {
        return (this[_.s].lt(FiniteInt_1.FiniteInt.zero)) ? this.negate() : this;
    };
    InfiniteInt.prototype.subtract = function (rhs) {
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return new InfiniteInt_(rhs).negate();
        }
        rhs = new InfiniteInt_(rhs);
        if (rhs[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return this.identity();
        }
        if (this[_.s].neq(rhs[_.s])) {
            rhs = rhs.negate();
            return this.add(rhs);
        }
        var m = this;
        // negative - negative => -|a| - -|b| => -|a| + |b| => |b| - |a|
        if (this[_.s].lt(FiniteInt_1.FiniteInt.zero)) {
            m = new InfiniteInt(rhs[_.d], FiniteInt_1.FiniteInt.one);
            rhs = new InfiniteInt(this[_.d], FiniteInt_1.FiniteInt.one);
        }
        // Both are positive => a - b
        var sign = m.compareAbs(rhs);
        if (sign === 0) {
            return InfiniteInt_.zero;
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
        var borrow = FiniteInt_1.FiniteInt.zero;
        var i;
        for (i = 0; i < bl; i++) {
            var digit = a[i].sub(borrow).sub(b[i]);
            if (digit.lt(FiniteInt_1.FiniteInt.zero)) {
                digit = digit.add(InfiniteInt_.base);
                borrow = FiniteInt_1.FiniteInt.one;
            }
            else {
                borrow = FiniteInt_1.FiniteInt.zero;
            }
            diff[i] = digit;
        }
        for (i = bl; i < al; i++) {
            var digit = a[i].sub(borrow);
            if (digit.lt(FiniteInt_1.FiniteInt.zero)) {
                digit = digit.add(InfiniteInt_.base);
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
        return new InfiniteInt(diff, new FiniteInt_1.FiniteInt(sign));
    };
    InfiniteInt.prototype.minus
        = InfiniteInt.prototype.sub
            = InfiniteInt.prototype.subtract;
    InfiniteInt.prototype.multiply = function (rhs) {
        // TODO: Consider adding Karatsuba multiplication for large numbers
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return InfiniteInt_.zero;
        }
        rhs = new InfiniteInt_(rhs);
        if (rhs[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return InfiniteInt_.zero;
        }
        if (this.isUnit()) {
            if (this[_.s].lt(FiniteInt_1.FiniteInt.zero)) {
                return rhs.negate();
            }
            return rhs;
        }
        if (rhs.isUnit()) {
            if (rhs[_.s].lt(FiniteInt_1.FiniteInt.zero)) {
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
            partial[i] = FiniteInt_1.FiniteInt.zero;
        }
        var carry = FiniteInt_1.FiniteInt.zero;
        for (i = 0; i < bl; i++) {
            var bi = b[i];
            var jlimit = al + i;
            var digit = void 0;
            for (j = i; j < jlimit; j++) {
                digit = partial[j].add(bi.mul(a[j - i])).add(carry);
                var _a = digit.div(InfiniteInt_.base), q = _a[0], r_1 = _a[1];
                carry = q;
                partial[j] = r_1;
            }
            if (carry.neq(FiniteInt_1.FiniteInt.zero)) {
                digit = partial[j].add(carry);
                var _b = digit.div(InfiniteInt_.base), q = _b[0], r_2 = _b[1];
                carry = q;
                partial[j] = r_2;
            }
        }
        return new InfiniteInt(partial, this[_.s].mul(rhs[_.s]));
    };
    InfiniteInt.prototype.multiplyKaratsuba = function (rhs) {
        rhs = new InfiniteInt_(rhs);
        var multiplyKaratsuba = function (x, y) {
            var n = x.length().max(y.length());
            if (n.lte(InfiniteInt_.small[3])) {
                return x.multiply(y);
            }
            n = n.div(InfiniteInt_.small[2]);
            var a = x.lowerBits(n);
            var b = x.higherBits(n);
            var c = y.lowerBits(n);
            var d = y.higherBits(n);
            var ac = multiplyKaratsuba(a, c);
            var bd = multiplyKaratsuba(b, d);
            var abcd = multiplyKaratsuba(a.add(b), c.add(d));
            var product = ac;
            product = product.add(abcd.subtract(ac).subtract(bd).shiftLeft(n));
            product = product.add(bd.shiftLeft(n.multiply(InfiniteInt_.small[2])));
            return product;
        };
        return multiplyKaratsuba(this, rhs);
    };
    InfiniteInt.prototype.times
        = InfiniteInt.prototype.mul
            = InfiniteInt.prototype.multiplyKaratsuba;
    // This is slightly faster than regular multiplication, since it removes the
    // duplicated multiplcations.
    InfiniteInt.prototype.square = function () {
        // Normally, squaring a 10-digit number would take 100 multiplications.
        // Of these 10 are unique diagonals, of the remaining 90 (100-10), 45 are repeated.
        // This procedure saves (N*(N-1))/2 multiplications, (e.g., 45 of 100 multiplies).
        // Based on code by Gary Darby, Intellitech Systems Inc., www.DelphiForFun.org
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return InfiniteInt_.zero;
        }
        if (this.isUnit()) {
            return InfiniteInt_.one;
        }
        var digits = this[_.d];
        var length = digits.length;
        var imult1 = new Array(length + length + 1);
        for (var i_1 = 0; i_1 < imult1.length; i_1++) {
            imult1[i_1] = FiniteInt_1.FiniteInt.zero;
        }
        var product, carry, k;
        var i;
        // Calculate diagonal
        for (i = 0; i < length; i++) {
            k = i * 2;
            product = digits[i].mul(digits[i]);
            var _a = product.div(InfiniteInt_.base), q = _a[0], r = _a[1];
            carry = q;
            imult1[k] = r;
            imult1[k + 1] = carry;
        }
        // Calculate repeating part
        for (i = 0; i < length; i++) {
            carry = FiniteInt_1.FiniteInt.zero;
            k = i * 2 + 1;
            for (var j = i + 1; j < length; j++, k++) {
                product = digits[j].mul(digits[i]).mul(2).add(imult1[k]).add(carry);
                var _b = product.div(InfiniteInt_.base), q_1 = _b[0], r_3 = _b[1];
                carry = q_1;
                imult1[k] = r_3;
            }
            k = length + i;
            var digit = carry.add(imult1[k]);
            var _c = digit.div(InfiniteInt_.base), q = _c[0], r = _c[1];
            carry = q;
            imult1[k] = r;
            imult1[k + 1] = imult1[k + 1].add(carry);
        }
        return new InfiniteInt(imult1, FiniteInt_1.FiniteInt.one);
    };
    // Throws an exception if n is outside of (-InfiniteInt.base, -1] or
    // [1, InfiniteInt.base).  It's not necessary to call this, since the
    // other division functions will call it if they are able to.
    InfiniteInt.prototype.divRemSmall = function (n) {
        var r;
        if (n === 0) {
            throw new Error("Divide by zero");
        }
        var n_s = new FiniteInt_1.FiniteInt(n < 0 ? -1 : 1);
        var sign = this[_.s].mul(n_s);
        n = Math.abs(n);
        if (n < 1 || n >= InfiniteInt_.base.value()) {
            throw new Error("Argument out of range");
        }
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return [InfiniteInt_.zero, InfiniteInt_.zero];
        }
        if (n === 1 || n === -1) {
            return [(sign.eq(FiniteInt_1.FiniteInt.one)) ? this.abs() : new InfiniteInt(this[_.d], sign), InfiniteInt_.zero];
        }
        // 2 <= n < InfiniteInt_base
        // divide a single digit by a single digit
        if (this[_.d].length === 1) {
            var _a = this[_.d][0].div(n), q0 = _a[0], r0 = _a[1];
            var q = new InfiniteInt([q0], FiniteInt_1.FiniteInt.one);
            r = new InfiniteInt([r0], FiniteInt_1.FiniteInt.one);
            if (sign.lt(FiniteInt_1.FiniteInt.zero)) {
                q = q.negate();
            }
            if (this[_.s].lt(FiniteInt_1.FiniteInt.zero)) {
                r = r.negate();
            }
            return [q, r];
        }
        var digits = this[_.d].slice();
        var quot = new Array(digits.length);
        var part = FiniteInt_1.FiniteInt.zero;
        var diff = FiniteInt_1.FiniteInt.zero;
        var i = 0;
        var guess;
        while (digits.length) {
            part = part.mul(InfiniteInt_.base).add(digits[digits.length - 1]);
            if (part.lt(n)) {
                quot[i++] = FiniteInt_1.FiniteInt.zero;
                digits.pop();
                diff = InfiniteInt_.base.mul(diff).add(part);
                continue;
            }
            guess = part.div(n)[0];
            var check = guess.mul(n);
            diff = part.sub(check);
            quot[i++] = guess;
            digits.pop();
            part = diff;
        }
        r = new InfiniteInt([diff], FiniteInt_1.FiniteInt.one);
        if (this[_.s].lt(FiniteInt_1.FiniteInt.zero)) {
            r = r.negate();
        }
        return [new InfiniteInt(quot.reverse(), sign), r];
    };
    InfiniteInt.prototype.divRem = function (rhs) {
        rhs = new InfiniteInt_(rhs);
        if (rhs[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            throw new Error("Divide by zero");
        }
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return [InfiniteInt_.zero, InfiniteInt_.zero];
        }
        if (rhs[_.d].length === 1) {
            return this.divRemSmall(rhs[_.s].mul(rhs[_.d][0]).value());
        }
        // Test for easy cases -- |n1| <= |n2|
        switch (this.compareAbs(rhs)) {
            case 0: // n1 == n2
                return [this[_.s].eq(rhs[_.s]) ? InfiniteInt_.one : InfiniteInt_.minusOne, InfiniteInt_.zero];
            case -1: // |n1| < |n2| 
                return [InfiniteInt_.zero, this.identity()];
        }
        var sign = this[_.s].mul(rhs[_.s]);
        var a = rhs.abs();
        var b_digits = this[_.d];
        var b_index = b_digits.length;
        var quot = [];
        var guess;
        var part = new InfiniteInt([], FiniteInt_1.FiniteInt.zero);
        while (b_index) {
            part[_.d].unshift(b_digits[--b_index]);
            part = new InfiniteInt(part[_.d], FiniteInt_1.FiniteInt.one);
            if (part.compareAbs(rhs) < 0) {
                quot.push(FiniteInt_1.FiniteInt.zero);
                continue;
            }
            if (part[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
                guess = FiniteInt_1.FiniteInt.zero;
            }
            else {
                var xlen = part[_.d].length, ylen = a[_.d].length;
                var highx = part[_.d][xlen - 1].mul(InfiniteInt_.base).add(part[_.d][xlen - 2]);
                var highy = a[_.d][ylen - 1].mul(InfiniteInt_.base).add(a[_.d][ylen - 2]);
                if (part[_.d].length > a[_.d].length) {
                    // The length of part._d can either match a._d length,
                    // or exceed it by one.
                    highx = highx.add(FiniteInt_1.FiniteInt.one).mul(InfiniteInt_.base);
                }
                var _a = highx.div(highy), q = _a[0], r = _a[1];
                if (r.neq(FiniteInt_1.FiniteInt.zero)) {
                    q = q.add(FiniteInt_1.FiniteInt.one);
                }
                var ceiling = q;
                guess = ceiling;
            }
            var check = void 0;
            do {
                check = a.multiplySingleDigit(guess.value());
                if (check.compareAbs(part) <= 0) {
                    break;
                }
                guess = guess.sub(FiniteInt_1.FiniteInt.one);
            } while (guess.toBool());
            quot.push(guess);
            if (!(guess.toBool())) {
                continue;
            }
            var diff = part.subtract(check);
            part[_.d] = diff[_.d].slice();
        }
        return [new InfiniteInt(quot.reverse(), sign), new InfiniteInt(part[_.d], this[_.s])];
    };
    InfiniteInt.prototype.divMod = InfiniteInt.prototype.divRem;
    InfiniteInt.prototype.div = function (divisor) {
        return this.divMod(divisor)[0];
    };
    InfiniteInt.prototype.mod = function (divisor) {
        return this.divMod(divisor)[1];
    };
    InfiniteInt.prototype.quotient = InfiniteInt.prototype.div;
    InfiniteInt.prototype.remainder = InfiniteInt.prototype.mod;
    // Multiply a InfiniteInt by a single-digit native number
    // Assumes that this and n are >= 0
    // This is not really intended to be used outside the library itself
    InfiniteInt.prototype.multiplySingleDigit = function (n) {
        if (n === 0 || this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return InfiniteInt_.zero;
        }
        if (n === 1) {
            return this;
        }
        var digit;
        if (this[_.d].length === 1) {
            digit = this[_.d][0].mul(n);
            if (digit.gte(InfiniteInt_.base)) {
                var _a = digit.div(InfiniteInt_.base), q = _a[0], r = _a[1];
                return new InfiniteInt([r, q], FiniteInt_1.FiniteInt.one);
            }
            return new InfiniteInt([digit], FiniteInt_1.FiniteInt.one);
        }
        if (n === 2) {
            return this.add(this);
        }
        if (this.isUnit()) {
            return new InfiniteInt([new FiniteInt_1.FiniteInt(n)], FiniteInt_1.FiniteInt.one);
        }
        var a = this[_.d];
        var al = a.length;
        var pl = al + 1;
        var partial = new Array(pl);
        for (var i = 0; i < pl; i++) {
            partial[i] = FiniteInt_1.FiniteInt.zero;
        }
        var carry = FiniteInt_1.FiniteInt.zero;
        var j;
        for (j = 0; j < al; j++) {
            digit = a[j].mul(n).add(carry);
            var _b = digit.div(InfiniteInt_.base), q = _b[0], r = _b[1];
            carry = q;
            partial[j] = r;
        }
        if (carry.toBool()) {
            partial[j] = carry;
        }
        return new InfiniteInt(partial, FiniteInt_1.FiniteInt.one);
    };
    InfiniteInt.prototype.compareAbs = function (rhs) {
        if (this === rhs) {
            return 0;
        }
        if (!(InfiniteInt_.is(rhs))) {
            rhs = new InfiniteInt_(rhs);
        }
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return (rhs[_.s].neq(FiniteInt_1.FiniteInt.zero)) ? -1 : 0;
        }
        if (rhs[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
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
            if (a[i].neq(b[i])) {
                return a[i].lt(b[i]) ? -1 : 1;
            }
        }
        return 0;
    };
    InfiniteInt.prototype.compare = function (n) {
        if (this === n) {
            return 0;
        }
        n = new InfiniteInt_(n);
        if (this[_.s].eq(FiniteInt_1.FiniteInt.zero)) {
            return -(n[_.s].value());
        }
        if (this[_.s].eq(n[_.s])) { // both positive or both negative
            var cmp = this.compareAbs(n);
            return this[_.s].mul(cmp).value();
        }
        else {
            return this[_.s].value();
        }
    };
    InfiniteInt.prototype.isUnit = function () {
        return 0 ||
            this === InfiniteInt_.one ||
            this === InfiniteInt_.minusOne ||
            (this[_.d].length === 1 && this[_.d][0].eq(FiniteInt_1.FiniteInt.one));
    };
    InfiniteInt.prototype.lt = function (rhs) {
        return this.compare(rhs) < 0;
    };
    InfiniteInt.prototype.gt = function (rhs) {
        return this.compare(rhs) > 0;
    };
    InfiniteInt.prototype.lte = function (rhs) {
        return !(this.gt(rhs));
    };
    InfiniteInt.prototype.gte = function (rhs) {
        return !(this.lt(rhs));
    };
    InfiniteInt.prototype.eq = function (rhs) {
        return !(this.lt(rhs)) && !(this.gt(rhs));
    };
    InfiniteInt.prototype.neq = function (rhs) {
        return !(this.eq(rhs));
    };
    InfiniteInt.prototype.squareRootBinarySearch = function () {
        var low = InfiniteInt_.one;
        var high = this.identity();
        while (low.lte(high)) {
            var mid = low.add(high).div(InfiniteInt_.small[2]);
            if (mid.square().gt(this)) {
                high = mid.subtract(InfiniteInt_.one);
            }
            else {
                low = mid.add(InfiniteInt_.one);
            }
        }
        return high;
    };
    InfiniteInt.prototype.sqrt
        = InfiniteInt.prototype.squareRoot
            = InfiniteInt.prototype.squareRootBinarySearch;
    InfiniteInt.prototype.isEven = function () {
        var digits = this[_.d];
        return this[_.s].eq(FiniteInt_1.FiniteInt.zero) || digits.length === 0 || (digits[0].div(2)[1].eq(FiniteInt_1.FiniteInt.zero));
    };
    InfiniteInt.prototype.isOdd = function () {
        return !(this.isEven());
    };
    InfiniteInt.prototype.isPositive = function () {
        return this[_.s].isPositive();
    };
    InfiniteInt.prototype.isNegative = function () {
        return this[_.s].isNegative();
    };
    InfiniteInt.prototype.pow = function (rhs) {
        rhs = new InfiniteInt_(rhs);
        if (this.isUnit()) {
            if (this[_.s].isPositive()) {
                return this;
            }
            else {
                return rhs.isOdd() ? this : this.negate();
            }
        }
        if (rhs[_.s].isZero()) {
            return InfiniteInt_.one;
        }
        else if (rhs[_.s].isNegative()) {
            if (this[_.s].isZero()) {
                throw new Error("Divide by zero");
            }
            else {
                return InfiniteInt_.zero;
            }
        }
        if (this[_.s].isZero()) {
            return InfiniteInt_.zero;
        }
        if (rhs.isUnit()) {
            return this;
        }
        if (rhs.compareAbs(InfiniteInt_.maxExp.value()) > 0) {
            throw new Error("exponent too large in InfiniteInt.pow");
        }
        var x = this;
        var aux = InfiniteInt_.one;
        var two = InfiniteInt_.small[2];
        while (rhs.isPositive()) {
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
    InfiniteInt.prototype.modPow = function (exponent, modulus) {
        exponent = new InfiniteInt_(exponent);
        modulus = new InfiniteInt_(modulus);
        var result = InfiniteInt_.one;
        var base = this;
        while (exponent.isPositive()) {
            if (exponent.isOdd()) {
                result = result.multiply(base).remainder(modulus);
            }
            exponent = exponent.quotient(InfiniteInt_.small[2]);
            if (exponent.isPositive()) {
                base = base.square().remainder(modulus);
            }
        }
        return result;
    };
    InfiniteInt.prototype.shiftLeft = function (offset) {
        offset = new InfiniteInt_(offset);
        var d = this[_.d];
        var r = [];
        while (!((offset = offset.subtract(InfiniteInt_.one)).isNegative())) {
            r.push(FiniteInt_1.FiniteInt.zero);
        }
        d = r.concat(d);
        return new InfiniteInt(d, this[_.s]);
    };
    InfiniteInt.prototype.shiftRight = function (offset) {
        offset = new InfiniteInt_(offset);
        var d = this[_.d].slice();
        while (!((offset = offset.subtract(InfiniteInt_.one)).isNegative())) {
            d.pop();
        }
        return new InfiniteInt(d, this[_.s]);
    };
    InfiniteInt.prototype.higherBits = function (n) {
        n = new InfiniteInt_(n);
        return new InfiniteInt(this[_.d].slice(Number(n.toString())), this[_.s]);
    };
    InfiniteInt.prototype.lowerBits = function (n) {
        return new InfiniteInt(this[_.d].slice(0, Number(n.toString())), this[_.s]);
    };
    InfiniteInt.prototype.length = function () {
        return new InfiniteInt_(this[_.d].length);
    };
    InfiniteInt.prototype.max = function (rhs) {
        rhs = new InfiniteInt_(rhs);
        return 0 ||
            this.lt(rhs) ? rhs : this;
    };
    InfiniteInt.prototype.min = function (rhs) {
        rhs = new InfiniteInt_(rhs);
        return 0 ||
            this.lt(rhs) ? this : rhs;
    };
    InfiniteInt.prototype.increment = function () {
        return this.add(InfiniteInt_.one);
    };
    InfiniteInt.prototype.inc = InfiniteInt.prototype.increment;
    InfiniteInt.prototype.decrement = function () {
        return this.sub(InfiniteInt_.one);
    };
    InfiniteInt.prototype.dec = InfiniteInt.prototype.decrement;
    InfiniteInt.prototype['+'] = InfiniteInt.prototype.plus;
    InfiniteInt.prototype['-'] = InfiniteInt.prototype.minus;
    InfiniteInt.prototype['x'] = InfiniteInt.prototype.mul;
    InfiniteInt.prototype['/'] = InfiniteInt.prototype.div;
    InfiniteInt.prototype['%'] = InfiniteInt.prototype.mod;
    InfiniteInt.prototype['<'] = InfiniteInt.prototype.lt;
    InfiniteInt.prototype['<='] = InfiniteInt.prototype.lte;
    InfiniteInt.prototype['>'] = InfiniteInt.prototype.gt;
    InfiniteInt.prototype['>='] = InfiniteInt.prototype.gte;
    InfiniteInt.prototype['='] = InfiniteInt.prototype.eq;
    InfiniteInt.prototype['!='] = InfiniteInt.prototype.neq;
    InfiniteInt.prototype['^'] = InfiniteInt.prototype.pow;
    return InfiniteInt_;
})();
exports.InfiniteInt = InfiniteInt;
exports.BigInt = InfiniteInt;
exports.default = InfiniteInt;
function f0() {
    var a = new InfiniteInt('133');
    var b = new InfiniteInt('2002');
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
    var a = new InfiniteInt('123456789');
    var b = new InfiniteInt('10000000000');
    var c = new InfiniteInt('987654321');
    var d = a.multiply(b).add(c);
    var e = d.divRem('12344');
    var f = a.sub(c);
    console.log({
        a: a.toString(),
        b: b.toString(),
        c: c.toString(),
        d: d.toString(),
        e: e.toString(),
        f: f[_.d].map(function (_) { return _.value(); }),
    }); // '1234567890987654321'
}
function f2() {
    var a = new InfiniteInt('738469332');
    var b = new InfiniteInt('52792');
    var _a = a.divRem(b), c = _a[0], d = _a[1];
    console.log({
        c: c.toString(),
        d: d.toString(),
    });
}
function f3() {
    var a = new InfiniteInt(53896389781481);
    var b = a.squareRootBinarySearch();
    console.log({
        b: b.toString(),
    });
}
function f4() {
    var a = new InfiniteInt(4);
    var b = a.pow(5);
    console.log({
        a: a.toString(),
        b: b.toString(),
    });
}
function f5() {
    var a = new InfiniteInt(4);
    var b = a.modPow(5, 7);
    console.log({
        a: a.toString(),
        b: b.toString(),
    });
}
function f6() {
    var a = new InfiniteInt('43753446324624375344632462646644134624894375344632462');
    var b = new InfiniteInt('64664413462489437534463246243753446324624375344632462646644134624894375344632462');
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
