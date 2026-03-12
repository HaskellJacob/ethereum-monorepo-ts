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
exports.SmallInt = exports.FiniteInt = void 0;
var $ = __importStar(require("lib/$0"));
var FiniteIntInternalKeys = {
    FiniteInt: Symbol(),
    value: Symbol(),
};
var _ = FiniteIntInternalKeys;
var FiniteInt = (function () {
    var FiniteInt = (function FiniteIntThunk() {
        var FiniteInt;
        FiniteInt = $.Constructor(function (value) {
            if (isFiniteInt(value))
                return value;
            this[_.FiniteInt] = true;
            this[_.value] = value;
        });
        FiniteInt.clone = function () {
            var NextFiniteInt = FiniteIntThunk();
            $.initializeProperties(FiniteInt.prototype, NextFiniteInt.prototype);
            return NextFiniteInt;
        };
        FiniteInt.is = (function (target) {
            return (target !== null) && (target !== undefined) && target[_.FiniteInt] === true;
        });
        var isFiniteInt = FiniteInt.is;
        FiniteInt.one = new FiniteInt(1);
        FiniteInt.zero = new FiniteInt(0);
        return FiniteInt;
    })();
    var supportNegativeDivision;
    supportNegativeDivision = (function (div) {
        return function (divisor) {
            var dividend = this;
            divisor = new FiniteInt(divisor);
            var isNegativeDividend = dividend.isNegative();
            var isNegativeDivisor = divisor.isNegative();
            if (isNegativeDividend)
                dividend = dividend.negate();
            if (isNegativeDivisor)
                divisor = divisor.negate();
            var _a = new $.Function(div).apply(dividend, [divisor]), quotient = _a[0], remainder = _a[1];
            if (isNegativeDividend) {
                quotient = quotient.add(one);
                remainder = remainder.negate().add(divisor);
                if (!isNegativeDivisor)
                    quotient = quotient.negate();
            }
            else if (isNegativeDivisor) {
                quotient = quotient.negate();
            }
            return [quotient, remainder];
        };
    });
    FiniteInt.prototype.add = function (rhs) {
        rhs = new FiniteInt(rhs);
        var add;
        add = function (a, b) {
            while (b) {
                var carry = (a & b) << 1;
                a ^= b;
                b = carry;
            }
            return a;
        };
        add = $.Y.trampoline(function (add) { return function (a, b) {
            var carry = (a & b) << 1;
            a ^= b;
            b = carry;
            return 0 ||
                b ? add(a, b) : a;
        }; });
        return new FiniteInt(add(this[_.value], rhs[_.value]));
    };
    FiniteInt.prototype.plus
        = FiniteInt.prototype.add;
    /**
     * a - b =
     * a + (-b)
     */
    FiniteInt.prototype.sub = function (rhs) {
        rhs = new FiniteInt(rhs);
        return this.add(rhs.negate());
    };
    /**
     * a - b =
     * -(-a + b) =
     * ~(-a + b - 1) =
     * ~(-(a + 1) + b) =
     * ~(~a + b)
     */
    FiniteInt.prototype.sub = function (rhs) {
        return this.bitwiseNegation().add(rhs).bitwiseNegation();
    };
    FiniteInt.prototype.sub = function (rhs) {
        rhs = new FiniteInt(rhs);
        var sub;
        sub = function (a, b) { return ($.Y.trampoline(function (sub) { return function (a, b) {
            var carry = (a & b) << 1;
            a ^= b;
            b = carry;
            return 0 ||
                b ? sub(a, b) : ~a;
        }; })(~a, b)); };
        sub = function (a, b) {
            while (b) {
                var carry = ((~a) & b) << 1;
                a ^= b;
                b = carry;
            }
            return a;
        };
        sub = $.Y.trampoline(function (sub) { return function (a, b) {
            var carry = ((~a) & b) << 1;
            a ^= b;
            b = carry;
            return 0 ||
                b ? sub(a, b) : a;
        }; });
        return new FiniteInt(sub(this[_.value], rhs[_.value]));
    };
    FiniteInt.prototype.minus
        = FiniteInt.prototype.subtract
            = FiniteInt.prototype.sub;
    FiniteInt.prototype.mul = function (rhs) {
        rhs = new FiniteInt(rhs);
        var mul;
        mul = function (a, b) {
            var bneg = b.isNegative();
            if (bneg) {
                b = b.negate();
            }
            var k = new FiniteInt(0);
            while (b.toBool()) {
                if (b.and(1).toBool()) {
                    k = a.add(k);
                }
                a = a.leftShift(1);
                b = b.rightShift(1);
            }
            if (bneg) {
                k = k.negate();
            }
            return k;
        };
        return mul(this, rhs);
    };
    FiniteInt.prototype.times
        = FiniteInt.prototype.multiply
            = FiniteInt.prototype.mul;
    FiniteInt.prototype.div = function (divisor) {
        divisor = new FiniteInt(divisor);
        var divPositive;
        divPositive = function (n, d) {
            var q = zero, r = zero;
            var msb = n.msb32();
            for (; msb.neq(zero); msb = msb.rightShift(1)) {
                r = r.leftShift(1);
                r = r.or(n.and(msb).neq(zero) ? 1 : 0);
                if (r.gte(d)) {
                    r = r.sub(d);
                    q = q.or(msb);
                }
            }
            return [q, r];
        };
        if (divisor.eq(zero))
            throw new Error;
        return divPositive(this, divisor);
    };
    FiniteInt.prototype.div = function (divisor) {
        divisor = new FiniteInt(divisor);
        var divPositive;
        divPositive = $.Y(function (divPositive) { return function (dividend, divisor) {
            if (dividend.eq(divisor)) {
                return 0 ||
                    [one, zero];
            }
            else if (dividend.lt(divisor)) {
                return 0 ||
                    [zero, dividend];
            }
            var currentDivisor = divisor;
            var quotient = new FiniteInt(1);
            while (currentDivisor.leftShift(1).lte(dividend)) {
                currentDivisor = currentDivisor.leftShift(1);
                quotient = quotient.leftShift(1);
            }
            var _a = divPositive(dividend.sub(currentDivisor), divisor), quotientStep = _a[0], remainder = _a[1];
            quotient = quotient.add(quotientStep);
            return [quotient, remainder];
        }; });
        if (divisor.eq(zero))
            throw new Error;
        return divPositive(this, divisor);
    };
    FiniteInt.prototype.div = supportNegativeDivision(FiniteInt.prototype.div);
    FiniteInt.prototype.pow = function (exponent) {
        exponent = new FiniteInt(exponent);
        var pow;
        pow = function (base, power) {
            var exponentiation = new FiniteInt(1);
            while (power.neq(zero)) {
                if (power.and(one).eq(one)) {
                    exponentiation = exponentiation.mul(base);
                }
                base = base.mul(base);
                power = power.rightShift(1);
            }
            return exponentiation;
        };
        if (exponent.isNegative())
            throw new Error;
        return pow(this, exponent);
    };
    FiniteInt.prototype.exponentiation
        = FiniteInt.prototype.power
            = FiniteInt.prototype.pow;
    FiniteInt.prototype.sq = function () {
        var sq;
        sq = function (base) { return base.pow(2); };
        return sq(this);
    };
    FiniteInt.prototype.square
        = FiniteInt.prototype.sq;
    FiniteInt.prototype.sqrt = function () {
        var sqrt;
        sqrt = function (n) {
            var msb = n.msb32();
            var result = zero;
            while (msb.neq(zero)) {
                var nextResult = msb.add(result);
                if (nextResult.pow(2).lte(n)) {
                    result = nextResult;
                }
                msb = msb.rightShift(1);
            }
            return result;
        };
        return sqrt(this);
    };
    FiniteInt.prototype.squareRoot
        = FiniteInt.prototype.sqrt;
    FiniteInt.prototype.bitwiseAnd = function (rhs) {
        rhs = new FiniteInt(rhs);
        return new FiniteInt((this[_.value]) & (rhs[_.value]));
    };
    FiniteInt.prototype.and =
        FiniteInt.prototype.bitwiseAnd;
    FiniteInt.prototype.bitwiseOr = function (rhs) {
        rhs = new FiniteInt(rhs);
        return new FiniteInt((this[_.value]) | (rhs[_.value]));
    };
    FiniteInt.prototype.or =
        FiniteInt.prototype.bitwiseOr;
    FiniteInt.prototype.bitwiseXor = function (rhs) {
        rhs = new FiniteInt(rhs);
        return new FiniteInt((this[_.value]) ^ (rhs[_.value]));
    };
    FiniteInt.prototype.xor =
        FiniteInt.prototype.bitwiseXor;
    FiniteInt.prototype.bitwiseNegation = function () {
        return new FiniteInt(~(this[_.value]));
    };
    FiniteInt.prototype.bitwiseLeftShift = function (offset) {
        return new FiniteInt((this[_.value]) << offset);
    };
    FiniteInt.prototype.leftShift =
        FiniteInt.prototype.bitwiseLeftShift;
    FiniteInt.prototype.bitwiseRightShift = function (offset) {
        return new FiniteInt((this[_.value]) >> offset);
    };
    FiniteInt.prototype.rightShift =
        FiniteInt.prototype.bitwiseRightShift;
    /**
     * -a = ~(a - 1)
     * -(a + 1) = ~a
    */
    FiniteInt.prototype.negate = function () {
        return this.bitwiseNegation().add(1);
    };
    FiniteInt.prototype.negation
        = FiniteInt.prototype.negate;
    FiniteInt.prototype.value = function () {
        return this[_.value];
    };
    FiniteInt.prototype.lte = function (rhs) {
        var lte;
        lte = function (a, b) {
            var msb = a.xor(b).msb32(); // the most significant bit that differs
            return 0 ||
                !(b.and(msb).xor(msb).neq(0)); // b contains the msb
        };
        lte = function (a, b) {
            var lte = function (x, y) {
                var sign = function (x) { return x >> 31; };
                var invert = function (x) { return !x ? 1 : 0; };
                var diffSign = sign(x) ^ sign(y); //is 1 when signs are different
                var a = diffSign & sign(x); //diff signs and x is neg, gives 1
                var b = invert(diffSign) & invert(sign(y + (~x + 1))); //same signs and difference is pos or = 0, gives 1
                var c = a | b;
                return !!c;
            };
            return lte(a.value(), b.value());
        };
        lte = function (x, y) {
            var sign = function (x) { return (x.rightShift(31)); };
            var invert = function (x) { return (new FiniteInt(!(x.value()) ? 1 : 0)); };
            var diffSign = sign(x).xor(sign(y));
            var a = diffSign.and(sign(x));
            var b = invert(diffSign).and(invert(sign(y.add(x.negate()))));
            var c = a.or(b);
            return c.toBool();
        };
        //return this.value() <= new FiniteInt(rhs).value();
        return lte(this, new FiniteInt(rhs));
    };
    FiniteInt.prototype.gte = function (rhs) {
        return new FiniteInt(rhs).lte(this);
    };
    FiniteInt.prototype.lt = function (rhs) {
        return !(this.gte(rhs));
    };
    FiniteInt.prototype.lessThan =
        FiniteInt.prototype.lt;
    FiniteInt.prototype.gt = function (rhs) {
        return !(this.lte(rhs));
    };
    FiniteInt.prototype.greaterThan =
        FiniteInt.prototype.gt;
    FiniteInt.prototype.equal = function (rhs) {
        rhs = new FiniteInt(rhs);
        return !(this[_.value] ^ rhs[_.value]);
    };
    FiniteInt.prototype.eq =
        FiniteInt.prototype.equal;
    FiniteInt.prototype.notEqual = function (rhs) {
        rhs = new FiniteInt(rhs);
        return !!(this[_.value] ^ rhs[_.value]);
    };
    FiniteInt.prototype.neq =
        FiniteInt.prototype.notEqual;
    FiniteInt.prototype.isNegative = function () {
        return this.rightShift(31).and(1).eq(1);
    };
    FiniteInt.prototype.isZero = function () {
        return this.eq(FiniteInt.zero);
    };
    FiniteInt.prototype.isPositive = function () {
        return this.rightShift(31).and(1).eq(0);
    };
    FiniteInt.prototype.msb32 = function () {
        var msb32;
        msb32 = $.Y(function (msb32) { return function (n) { return ((n.eq(1)) ?
            new FiniteInt(1) :
            (n.neq(0)) ?
                msb32(n.rightShift(1)).leftShift(1) :
                new FiniteInt(0)); }; });
        msb32 = (function () {
            var msb32;
            msb32 = $.Y.trampoline(function (msb32) { return function (n, acc, cont, brk) {
                if (acc === void 0) { acc = one; }
                if (cont === void 0) { cont = $.Y.cont; }
                if (brk === void 0) { brk = false; }
                return (brk ?
                    cont(acc) :
                    (n.eq(one)) ?
                        msb32(n, one, cont, true) :
                        (n.neq(0)) ?
                            msb32(n.rightShift(1), acc, function (acc) { return cont(acc.leftShift(1)); }) :
                            msb32(n, zero, cont, true));
            }; });
            return msb32;
        })();
        return msb32(this);
    };
    FiniteInt.prototype.msb32 = function () {
        var msb = this;
        msb = msb.or(msb.rightShift(1));
        msb = msb.or(msb.rightShift(2));
        msb = msb.or(msb.rightShift(4));
        msb = msb.or(msb.rightShift(8));
        msb = msb.or(msb.rightShift(16));
        msb = msb.sub(msb.rightShift(1));
        return msb;
    };
    FiniteInt.prototype.msb32 = function () {
        var msb = this;
        msb = msb.or(msb.rightShift(1));
        msb = msb.or(msb.rightShift(2));
        msb = msb.or(msb.rightShift(4));
        msb = msb.or(msb.rightShift(8));
        msb = msb.or(msb.rightShift(16));
        msb = msb.add(1).rightShift(1);
        return msb;
    };
    FiniteInt.prototype.toBinaryString = function () {
        var toBinaryString;
        toBinaryString = $.Y(function (toBinaryString) { return function (a, i) {
            if (i === void 0) { i = 32; }
            return ((0 < i) ?
                toBinaryString(a.rightShift(1), i - 1) + a.and(1).value() :
                '');
        }; });
        return toBinaryString(this);
    };
    FiniteInt.prototype.toBinaryString = function () {
        var toBinaryString;
        toBinaryString = $.Y(function (toBinaryString) { return function (a, i) {
            if (i === void 0) { i = 32; }
            return ((0 < i) ?
                toBinaryString(a >> 1, i - 1) + (a & 1) :
                '');
        }; });
        return toBinaryString(this.value());
    };
    FiniteInt.prototype.toBool = function () {
        return this.neq(0);
    };
    FiniteInt.prototype.toString = function () {
        return this[_.value].toString();
    };
    return FiniteInt;
})();
exports.FiniteInt = FiniteInt;
exports.SmallInt = FiniteInt;
exports.default = FiniteInt;
var isFiniteInt = FiniteInt.is, one = FiniteInt.one, zero = FiniteInt.zero;
