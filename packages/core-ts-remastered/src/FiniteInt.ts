import * as T from 'lib/type'
import * as $ from 'lib/$0'

interface FiniteIntInternalKeys {
  readonly FiniteInt: unique symbol;
  readonly value: unique symbol;
}
const FiniteIntInternalKeys = {
  FiniteInt: Symbol(),
  value: Symbol(),
} as FiniteIntInternalKeys;
let _ = FiniteIntInternalKeys;
type _ = typeof _;

declare namespace FiniteInt {
  type Optional = T.Int | FiniteInt;
  interface Constructor {
    new (value: FiniteInt.Optional): FiniteInt;
    (value: FiniteInt.Optional): void;
    prototype: FiniteInt;
    clone: () => FiniteInt.Constructor;
    is: (target: T.Any) => target is FiniteInt;
    one: FiniteInt;
    zero: FiniteInt;
  }
}
interface FiniteInt {
  [_.FiniteInt]: true;
  [_.value]: T.Int;
  add: (rhs: FiniteInt.Optional) => FiniteInt;
  plus: this['add'];
  sub: (rhs: FiniteInt.Optional) => FiniteInt;
  subtract: this['sub'];
  minus: this['sub'];
  mul: (rhs: FiniteInt.Optional) => FiniteInt;
  multiply: this['mul'];
  times: this['mul'];
  div: (dividend: FiniteInt.Optional) => [quotient: FiniteInt, remainder: FiniteInt];
  pow: (exponent: FiniteInt.Optional) => FiniteInt;
  power: this['pow'];
  exponentiation: this['pow'];
  sq: () => FiniteInt;
  square: this['sq'];
  sqrt: () => FiniteInt;
  squareRoot: this['sqrt'];
  bitwiseAnd: (rhs: FiniteInt.Optional) => FiniteInt;
  and: this['bitwiseAnd'];
  bitwiseOr: (rhs: FiniteInt.Optional) => FiniteInt;
  or: this['bitwiseOr'];
  bitwiseXor: (rhs: FiniteInt.Optional) => FiniteInt;
  xor: this['bitwiseXor'];
  bitwiseNegation: () => FiniteInt;
  bitwiseLeftShift: (offset: T.Int) => FiniteInt;
  leftShift: this['bitwiseLeftShift'];
  bitwiseRightShift: (offset: T.Int) => FiniteInt;
  rightShift: this['bitwiseRightShift'];
  negate: () => FiniteInt;
  negation: this['negate'];
  lessThan: (rhs: FiniteInt.Optional) => T.Bool;
  lt: this['lessThan'];
  lte: (rhs: FiniteInt.Optional) => T.Bool;
  greaterThan: (rhs: FiniteInt.Optional) => T.Bool; 
  gt: this['greaterThan'];
  gte: (rhs: FiniteInt.Optional) => T.Bool;
  equal: (rhs: FiniteInt.Optional) => T.Bool;
  eq: this['equal'];
  notEqual: (rhs: FiniteInt.Optional) => T.Bool;
  neq: this['notEqual'];
  isZero: () => T.Bool;
  isNegative: () => T.Bool;
  isPositive: () => T.Bool;
  msb32: () => FiniteInt;
  value: () => T.Int;
  toBinaryString: () => T.String;
  toBool: () => T.Bool;
  toString: () => T.String;
}
let FiniteInt = (function (): FiniteInt.Constructor {
  let FiniteInt = (function FiniteIntThunk(): FiniteInt.Constructor {
    let FiniteInt: FiniteInt.Constructor;
    FiniteInt = $.Constructor(function (this, value) {
      if (isFiniteInt(value)) 
        return value;
      this[_.FiniteInt] = true;
      this[_.value] = value;
    });
    FiniteInt.clone = () => {
      let NextFiniteInt = FiniteIntThunk();
      $.initializeProperties(FiniteInt.prototype, NextFiniteInt.prototype);
      return NextFiniteInt;
    };
    FiniteInt.is = (
      (target):
      target is FiniteInt =>
      (target !== null) && (target !== undefined) && target[_.FiniteInt] === true
    );
    let {is: isFiniteInt} = FiniteInt;
    FiniteInt.one = new FiniteInt(1);
    FiniteInt.zero = new FiniteInt(0);
    return FiniteInt;
  })();
  let supportNegativeDivision: (div: FiniteInt['div']) => [div: FiniteInt['div']][0];
  supportNegativeDivision = (
    div => 
    function (this: FiniteInt, divisor) {
      let dividend = this;
      divisor = new FiniteInt(divisor);
  
      let isNegativeDividend = dividend.isNegative();
      let isNegativeDivisor = divisor.isNegative();
      if (isNegativeDividend)
        dividend = dividend.negate();
      if (isNegativeDivisor)
        divisor = divisor.negate();
      let [quotient, remainder] = new $.Function(div).apply(dividend, [divisor]);
      if (isNegativeDividend) {
        quotient = quotient.add(one);
        remainder = remainder.negate().add(divisor);
        if (!isNegativeDivisor)
          quotient = quotient.negate();
      } else if (isNegativeDivisor) {
        quotient = quotient.negate();
      }
      return [quotient, remainder];
    }
  );
  FiniteInt.prototype.add = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    let add: (a: T.Int, b: T.Int) => T.Int;
    add = (a, b) => {
      while (b) {
        let carry = (a & b) << 1;
        a ^= b;
        b = carry;
      }
      return a;
    };
    add = $.Y.trampoline(add => (a, b) => {
      let carry = (a & b) << 1;
      a ^= b;
		  b = carry;
      return 0 ||
      b ? add(a, b) : a
    });
    return new FiniteInt(add(this[_.value], rhs[_.value]));
  };
  FiniteInt.prototype.plus
    = FiniteInt.prototype.add;
  /**
   * a - b =
   * a + (-b)
   */
  FiniteInt.prototype.sub = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    return this.add(rhs.negate());
  }
  /**
   * a - b =
   * -(-a + b) =
   * ~(-a + b - 1) =
   * ~(-(a + 1) + b) =
   * ~(~a + b)
   */
  FiniteInt.prototype.sub = function (this: FiniteInt, rhs) {
    return this.bitwiseNegation().add(rhs).bitwiseNegation();
  };
  FiniteInt.prototype.sub = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    let sub: (a: T.Int, b: T.Int) => T.Int;
    sub = (a, b) => (
      $.Y.trampoline<typeof sub>(sub => (a, b) => {
        let carry = (a & b) << 1;
        a ^= b;
        b = carry;
        return 0 ||
        b ? sub(a, b) : ~a
      })(~a, b)
    );
    sub = (a, b) => {
      while (b) {
        let carry = ((~a) & b) << 1;
        a ^= b;
        b = carry;
      }
      return a;
    };
    sub = $.Y.trampoline(sub => (a, b) => {
      let carry = ((~a) & b) << 1;
      a ^= b;
      b = carry;
      return 0 ||
      b ? sub(a, b) : a
    });
    return new FiniteInt(sub(this[_.value], rhs[_.value]));
  };
  FiniteInt.prototype.minus
    = FiniteInt.prototype.subtract
    = FiniteInt.prototype.sub;
  FiniteInt.prototype.mul = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    let mul: (a: FiniteInt, b: FiniteInt) => FiniteInt;
    mul = (a, b) => {
      let bneg = b.isNegative();
      if (bneg) {
        b = b.negate();
      }
      let k = new FiniteInt(0);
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
    }
    return mul(this, rhs);
  };
  FiniteInt.prototype.times
    = FiniteInt.prototype.multiply
    = FiniteInt.prototype.mul;
  FiniteInt.prototype.div = function (this: FiniteInt, divisor) {
    divisor = new FiniteInt(divisor);
    let divPositive: (dividend: FiniteInt, divisor: FiniteInt) => [quotient: FiniteInt, remainder: FiniteInt];
    divPositive = (n, d) => {
      let q = zero, r = zero;
      let msb = n.msb32();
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
  FiniteInt.prototype.div = function (this: FiniteInt, divisor) {
    divisor = new FiniteInt(divisor);
    let divPositive: (dividend: FiniteInt, divisor: FiniteInt) => [quotient: FiniteInt, remainder: FiniteInt];
    divPositive = $.Y(divPositive => (dividend, divisor) => {
      if (dividend.eq(divisor)) {
        return 0 ||
        [one, zero];
      } else if (dividend.lt(divisor)) {
        return 0 ||
        [zero, dividend];
      }
      let currentDivisor = divisor;
      let quotient = new FiniteInt(1);
      while (currentDivisor.leftShift(1).lte(dividend)) {
        currentDivisor = currentDivisor.leftShift(1);
        quotient = quotient.leftShift(1);
      }
      let [quotientStep, remainder] = divPositive(dividend.sub(currentDivisor), divisor);
      quotient = quotient.add(quotientStep);
      return [quotient, remainder];
    });
    if (divisor.eq(zero))
      throw new Error;
    return divPositive(this, divisor);
  };
  FiniteInt.prototype.div = supportNegativeDivision(FiniteInt.prototype.div);
  FiniteInt.prototype.pow = function (this: FiniteInt, exponent) {
    exponent = new FiniteInt(exponent);
    let pow: (base: FiniteInt, power: FiniteInt) => FiniteInt;
    pow = (base, power) => {
      let exponentiation = new FiniteInt(1);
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
  FiniteInt.prototype.sq = function (this: FiniteInt) {
    let sq: (base: FiniteInt) => [square: FiniteInt][0];
    sq = base => base.pow(2);
    return sq(this);
  };
  FiniteInt.prototype.square
    = FiniteInt.prototype.sq;
  FiniteInt.prototype.sqrt = function (this: FiniteInt) {
    let sqrt: (n: FiniteInt) => [result: FiniteInt][0];
    sqrt = n => {
      let msb = n.msb32();
      let result = zero;
      while (msb.neq(zero)) {
        let nextResult = msb.add(result);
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
  FiniteInt.prototype.bitwiseAnd = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    return new FiniteInt((this[_.value]) & (rhs[_.value]));
  }
  FiniteInt.prototype.and =
    FiniteInt.prototype.bitwiseAnd;
  FiniteInt.prototype.bitwiseOr = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    return new FiniteInt((this[_.value]) | (rhs[_.value]));
  }
  FiniteInt.prototype.or =
    FiniteInt.prototype.bitwiseOr;
  FiniteInt.prototype.bitwiseXor = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    return new FiniteInt((this[_.value]) ^ (rhs[_.value]));
  };
  FiniteInt.prototype.xor =
    FiniteInt.prototype.bitwiseXor;
  FiniteInt.prototype.bitwiseNegation = function (this: FiniteInt) {
    return new FiniteInt(~(this[_.value]));
  };
  FiniteInt.prototype.bitwiseLeftShift = function (this: FiniteInt, offset) {
    return new FiniteInt((this[_.value]) << offset);
  };
  FiniteInt.prototype.leftShift =
    FiniteInt.prototype.bitwiseLeftShift;
  FiniteInt.prototype.bitwiseRightShift = function (this: FiniteInt, offset) {
    return new FiniteInt((this[_.value]) >> offset);
  };
  FiniteInt.prototype.rightShift =
    FiniteInt.prototype.bitwiseRightShift;
  /**
   * -a = ~(a - 1)
   * -(a + 1) = ~a
  */
  FiniteInt.prototype.negate = function (this: FiniteInt) {
    return this.bitwiseNegation().add(1);
  };
  FiniteInt.prototype.negation
    = FiniteInt.prototype.negate;
  FiniteInt.prototype.value = function (this: FiniteInt) {
    return this[_.value];
  };
  FiniteInt.prototype.lte = function (this: FiniteInt, rhs) {
    let lte: (a: FiniteInt, b: FiniteInt) => T.Bool;
    lte = (a, b) => {// buggy
      let msb = a.xor(b).msb32();// the most significant bit that differs
      return 0 ||
      !(b.and(msb).xor(msb).neq(0));// b contains the msb
    };
    lte = (a, b) => {
      let lte = (x: T.Int, y: T.Int) => {
        let sign = (x: T.Int): T.Int => x >> 31;
        let invert = (x: T.Int): T.Int => !x ? 1 : 0;
        let diffSign = sign(x) ^ sign(y); //is 1 when signs are different
        let a = diffSign & sign(x); //diff signs and x is neg, gives 1
        let b = invert(diffSign) & invert(sign(y + (~x + 1))); //same signs and difference is pos or = 0, gives 1
        let c = a | b;
        return !!c;
      };
      return lte(a.value(), b.value());
    };
    lte = (x, y) => {
      let sign = (x: FiniteInt): FiniteInt => (
        x.rightShift(31)
      );
      let invert = (x: FiniteInt): FiniteInt => (
        new FiniteInt(!(x.value()) ? 1 : 0)
      );
      let diffSign = sign(x).xor(sign(y));
      let a = diffSign.and(sign(x));
      let b = invert(diffSign).and(invert(sign(y.add(x.negate()))));
      let c = a.or(b);
      return c.toBool();
    };
    //return this.value() <= new FiniteInt(rhs).value();
    return lte(this, new FiniteInt(rhs));
  };
  FiniteInt.prototype.gte = function (this: FiniteInt, rhs) {
    return new FiniteInt(rhs).lte(this);
  };
  FiniteInt.prototype.lt = function (this: FiniteInt, rhs) {
    return !(this.gte(rhs));
  }
  FiniteInt.prototype.lessThan =
    FiniteInt.prototype.lt;
  FiniteInt.prototype.gt = function (this: FiniteInt, rhs) {
    return !(this.lte(rhs));
  }
  FiniteInt.prototype.greaterThan =
    FiniteInt.prototype.gt;
  FiniteInt.prototype.equal = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    return !(this[_.value] ^ rhs[_.value]);
  };
  FiniteInt.prototype.eq =
    FiniteInt.prototype.equal;
  FiniteInt.prototype.notEqual = function (this: FiniteInt, rhs) {
    rhs = new FiniteInt(rhs);
    return !!(this[_.value] ^ rhs[_.value]);
  };
  FiniteInt.prototype.neq =
    FiniteInt.prototype.notEqual;
  FiniteInt.prototype.isNegative = function (this: FiniteInt) {
    return this.rightShift(31).and(1).eq(1);
  };
  FiniteInt.prototype.isZero = function (this: FiniteInt) {
    return this.eq(FiniteInt.zero);
  };
  FiniteInt.prototype.isPositive = function (this: FiniteInt) {
    return this.rightShift(31).and(1).eq(0);
  };
  FiniteInt.prototype.msb32 = function (this: FiniteInt) {
    let msb32: (n: FiniteInt) => [msb: FiniteInt][0];
    msb32 = $.Y(msb32 => n => (
      (n.eq(1)) ?
      new FiniteInt(1) :
      (n.neq(0)) ?
      msb32(n.rightShift(1)).leftShift(1) :
      new FiniteInt(0)
    ));
    msb32 = (function () {
      let msb32: (n: FiniteInt, acc?: FiniteInt, cont?: $.Y.Cont<FiniteInt>, brk?: T.Bool) => [msb: FiniteInt][0];
      msb32 = $.Y.trampoline(msb32 => (n, acc = one, cont = $.Y.cont, brk = false) => (
        brk ?
        cont(acc) :
        (n.eq(one)) ?
        msb32(n, one, cont, true) :
        (n.neq(0)) ?
        msb32(n.rightShift(1), acc, acc => cont(acc.leftShift(1))) :
        msb32(n, zero, cont, true)
      ));
      return msb32;
    })();
    return msb32(this);
  };
  FiniteInt.prototype.msb32 = function (this: FiniteInt) {
    let msb = this;
    msb = msb.or(msb.rightShift(1));
    msb = msb.or(msb.rightShift(2));
    msb = msb.or(msb.rightShift(4));
    msb = msb.or(msb.rightShift(8));
    msb = msb.or(msb.rightShift(16));
    msb = msb.sub(msb.rightShift(1));
    return msb;
  };
  FiniteInt.prototype.msb32 = function (this: FiniteInt) {
    let msb = this;
    msb = msb.or(msb.rightShift(1));
    msb = msb.or(msb.rightShift(2));
    msb = msb.or(msb.rightShift(4));
    msb = msb.or(msb.rightShift(8));
    msb = msb.or(msb.rightShift(16));
    msb = msb.add(1).rightShift(1)
    return msb;
  };
  FiniteInt.prototype.toBinaryString = function (this: FiniteInt) {
    let toBinaryString: (a: FiniteInt, i?: T.Int) => T.String;
    toBinaryString = $.Y(toBinaryString => (a, i = 32) => (
      (0 < i) ?
      toBinaryString(a.rightShift(1), i - 1) + a.and(1).value() :
      ''
    ));
    return toBinaryString(this);
  };
  FiniteInt.prototype.toBinaryString = function (this: FiniteInt) {
    let toBinaryString: (a: T.Int, i?: T.Int) => T.String;
    toBinaryString = $.Y(toBinaryString => (a, i = 32) => (
      (0 < i) ?
      toBinaryString(a >> 1, i - 1) + (a & 1) :
      ''
    ));
    return toBinaryString(this.value());
  };
  FiniteInt.prototype.toBool = function (this: FiniteInt) {
    return this.neq(0);
  };
  FiniteInt.prototype.toString = function (this: FiniteInt) {
    return this[_.value].toString();
  };
  return FiniteInt;
})();

export {
  FiniteInt,
  FiniteInt as SmallInt
}
export default FiniteInt;

let {
  is: isFiniteInt,
  one,
  zero,
} = FiniteInt;