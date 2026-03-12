import * as $ from 'lib/$1'
import * as T from 'lib/type'
import {FiniteInt} from 'lib/FiniteInt'

interface InfiniteIntInternalKeys {
  readonly InfiniteInt: unique symbol;
  readonly d: unique symbol;
  readonly s: unique symbol;
}
const InfiniteIntInternalKeys = {
  InfiniteInt: Symbol(),
  d: Symbol(),
  s: Symbol(),
} as InfiniteIntInternalKeys;
let _ = InfiniteIntInternalKeys;
type _ = typeof _;

interface InfiniteInt {
  [_.d]: FiniteInt[];
  [_.s]: FiniteInt;
  '+': this['plus'];
  '-': this['minus'];
  'x': this['mul'];
  '/': this['div'];
  '%': this['mod'];
  '<': this['lt'];
  '<=': this['lte'];
  '>': this['gt'];
  '>=': this['gte'];
  '=': this['eq'];
  '!=': this['neq'];
  '^': this['pow'];
  valueOf: () => T.Int;
  toString: (base?: T.Int) => T.String;
  add: (rhs: InfiniteInt.Optional) => InfiniteInt;
  plus: this['add'];
  subtract: (rhs: InfiniteInt.Optional) => InfiniteInt;
  sub: this['subtract'];
  minus: this['subtract'];
  multiply: (rhs: InfiniteInt.Optional) => InfiniteInt;
  multiplyKaratsuba: this['multiply'];
  mul: this['multiply'];
  times: this['multiply'];
  negate: () => InfiniteInt;
  compareAbs: (rhs: InfiniteInt.Optional) => T.Int;
  compare: (rhs: InfiniteInt.Optional) => T.Int;
  abs: () => InfiniteInt;
  square: () => InfiniteInt;
  sq: this['square'];
  divRemSmall: (rhs: T.Int) => [quotient: InfiniteInt, remainder: InfiniteInt];
  divRem: (rhs: InfiniteInt.Optional) => [quotient: InfiniteInt, remainder: InfiniteInt];
  divMod: this['divRem'];
  div: (divisor: InfiniteInt.Optional) => [quotient: InfiniteInt][0];
  mod: (divisor: InfiniteInt.Optional) => [remainder: InfiniteInt][0];
  quotient: (divisor: InfiniteInt.Optional) => [quotient: InfiniteInt][0];
  remainder: (divisor: InfiniteInt.Optional) => [remainder: InfiniteInt][0];
  isUnit: () => T.Bool;
  multiplySingleDigit: (n: T.Int) => InfiniteInt;
  identity: () => InfiniteInt;
  squareRoot: () => InfiniteInt;
  squareRootBinarySearch: this['squareRoot'];
  sqrt: this['squareRoot'];
  lt: (rhs: InfiniteInt.Optional) => T.Bool;
  gt: (rhs: InfiniteInt.Optional) => T.Bool;
  lte: (rhs: InfiniteInt.Optional) => T.Bool;
  gte: (rhs: InfiniteInt.Optional) => T.Bool;
  eq: (rhs: InfiniteInt.Optional) => T.Bool;
  neq: (rhs: InfiniteInt.Optional) => T.Bool;
  isEven: () => T.Bool;
  isOdd: () => T.Bool;
  isPositive: () => T.Bool;
  isNegative: () => T.Bool;
  pow: (rhs: InfiniteInt.Optional) => InfiniteInt;
  // this.pow(exponent).mod(modulus)
  modPow: (exponent: InfiniteInt.Optional, modulus: InfiniteInt.Optional) => InfiniteInt;
  shiftLeft: (offset: InfiniteInt.Optional) => InfiniteInt;
  shiftRight: (offset: InfiniteInt.Optional) => InfiniteInt;
  higherBits: (n: InfiniteInt.Optional) => InfiniteInt;
  lowerBits: (n: InfiniteInt.Optional) => InfiniteInt;
  length: () => InfiniteInt;
  max: (rhs: InfiniteInt.Optional) => InfiniteInt;
  min: (rhs: InfiniteInt.Optional) => InfiniteInt;
  increment: () => InfiniteInt;
  inc: this['increment'];
  decrement: () => InfiniteInt;
  dec: this['decrement'];
}
declare namespace InfiniteInt {
  type Optional = InfiniteInt | T.String | T.Int;

  interface Class extends $.Class<InfiniteInt, [n: InfiniteInt.Optional, base?: T.Int]> {
    _: $.Class<InfiniteInt, [d?: FiniteInt[], s?: FiniteInt]>;
    is: (target: T.Any) => target is InfiniteInt;
    parse: (s: T.Any, base?: T.Int) => InfiniteInt;
    base: FiniteInt;
    base_log10: FiniteInt;
    zero: InfiniteInt;
    one: InfiniteInt;
    minusOne: InfiniteInt;
    maxExp: FiniteInt;
    digits: T.String[];
    small: InfiniteInt[];
  }
}

let InfiniteInt = (function (): InfiniteInt.Class {
  let isInfiniteInt: InfiniteInt.Class['is'];
  isInfiniteInt = (target): target is InfiniteInt => (
    target !== undefined && target !== null && target[_.InfiniteInt] === true
  );
  let parse: InfiniteInt.Class['parse'];
  parse = (s, base = 10) => {
    if (typeof s === 'string') {
      let parts = new RegExp('^([+\\-]?)?([0-9a-z]*)(?:\\.\\d*)?$', 'i').exec(s);
      if (parts) {
        let sign = parts[1] || "+";
        let digits = parts[2] || "";
        return 0 ||
        $.applyL({
          // Get the sign (we know it's not zero)
          sign: (sign === "-") ? new FiniteInt(-1) : new FiniteInt(1),
          // Strip leading zeros, and convert to array
          digits: digits.replace(/^0+/, "").split(""),
          base: InfiniteInt_.small[base],
        })
        (({sign, digits, base}) => {
          if (digits.length === 0) {
            return InfiniteInt_.zero;
          }
          let d = InfiniteInt_.zero;
          let small = InfiniteInt_.small;
          for (let i = 0; i < digits.length; i++) {
            d = d.multiply(base).add(small[parseInt(digits[i], 36)]);
          }
          return new InfiniteInt(d[_.d], sign);
        });
      }
      throw new Error;
    }
    return parse(`${s}`, base);
  };
  let InfiniteInt_: InfiniteInt.Class;
  InfiniteInt_ = (function () {
    let InfiniteInt = new $.Class<InfiniteInt, [n: InfiniteInt.Optional, base?: T.Int]>(
      function (this, n, base = 10) {
        if (isInfiniteInt(n)) {
          return n;
        }
        return parse(n, base);
      }
    );
    return InfiniteInt as InfiniteInt.Class;
  })();
  let InfiniteInt = new $.Class<InfiniteInt, [d?: FiniteInt[], s?: FiniteInt]>(
    function (this, d = [], s = new FiniteInt(1)) {
      while (d.length && (!d[d.length - 1] || d[d.length - 1].isZero())) {
        --d.length;
      }
      this[_.InfiniteInt] = true;
      this[_.d] = d;
      this[_.s] = d.length ? s : new FiniteInt(0);
    }
  );
  InfiniteInt_._ = InfiniteInt;
  InfiniteInt_.is = isInfiniteInt;
  InfiniteInt_.base = new FiniteInt(100);
  InfiniteInt_.base_log10 = new FiniteInt(2);
  InfiniteInt_.zero = new InfiniteInt([], new FiniteInt(0));
  InfiniteInt_.one = new InfiniteInt([new FiniteInt(1)], new FiniteInt(1));
  InfiniteInt_.minusOne = new InfiniteInt(InfiniteInt_.one[_.d], new FiniteInt(-1));
  InfiniteInt_.digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  InfiniteInt_.small = [InfiniteInt_.zero, InfiniteInt_.one];
  for (let i = 2; i ^ 37; i++) {
    InfiniteInt_.small.push(new InfiniteInt([new FiniteInt(i)], new FiniteInt(1)));
  }
  // The largest exponent allowed in pow and exp10 (0x7FFFFFFF or 2147483647)
  InfiniteInt_.maxExp = new FiniteInt(0x7FFFFFFF);

  InfiniteInt.prototype.valueOf = function(this: InfiniteInt) {
    return parseInt(this.toString(), 10);
  };
  InfiniteInt.prototype.identity = function (this: InfiniteInt) {
    return new InfiniteInt(this[_.d].slice(), this[_.s]);
  };
  InfiniteInt.prototype.toString = function(this: InfiniteInt, base = 10) {
    if (base < 2 || base > 36) {
      throw new Error("illegal radix " + base + ".");
    }
    if (this[_.s].eq(FiniteInt.zero)) {
      return "0";
    }
    if (base === 10) {
      let str = this[_.s].lt(FiniteInt.zero) ? "-" : "";
      str += this[_.d][this[_.d].length - 1].toString();
      for (let i = this[_.d].length - 2; i >= 0; i--) {
        let group = this[_.d][i].toString();
        while (group.length < InfiniteInt_.base_log10.value()) group = '0' + group;
        str += group;
      }
      return str;
    }
    else {
      let numerals = InfiniteInt_.digits;
      let base_ = InfiniteInt_.small[base];
      let sign = this[_.s];
  
      let n = this.abs();
      let digits: T.String[] = [];
      let digit: InfiniteInt;
  
      while (n[_.s].neq(FiniteInt.zero)) {
        let divmod = n.divRem(base_);
        n = divmod[0];
        digit = divmod[1];
        digits.push(numerals[digit.valueOf()]);
      }
      return (sign.lt(FiniteInt.zero) ? "-" : "") + digits.reverse().join("");
    }
  };
  InfiniteInt.prototype.add = function (this: InfiniteInt, rhs) {
    if (this[_.s].eq(FiniteInt.zero)) {
      return new InfiniteInt_(rhs);
    }
  
    rhs = new InfiniteInt_(rhs);
    if (rhs[_.s].eq(FiniteInt.zero)) {
      return this;
    }
    if (this[_.s].neq(rhs[_.s])) {
      rhs = rhs.negate();
      return this.subtract(rhs);
    }
  
    let a = this[_.d];
    let b = rhs[_.d];
    let al = a.length;
    let bl = b.length;
    let sum = new Array<FiniteInt>(Math.max(al, bl) + 1);
    let size = Math.min(al, bl);
    let carry = FiniteInt.zero;
    let digit: FiniteInt;
  
    for (var i = 0; i < size; i++) {
      digit = a[i].add(b[i]).add(carry);
      let [q, r] = digit.div(InfiniteInt_.base);
      sum[i] = r;
      carry = q;
    }
    if (bl > al) {
      a = b;
      al = bl;
    }
    for (i = size; carry.neq(FiniteInt.zero) && i < al; i++) {
      digit = a[i].add(carry);
      let [q, r] = digit.div(InfiniteInt_.base);
      sum[i] = r;
      carry = q;
    }
    if (carry.neq(FiniteInt.zero)) {
      sum[i] = carry;
    }
  
    for ( ; i < al; i++) {
      sum[i] = a[i];
    }
  
    return new InfiniteInt(sum, this[_.s]);
  };
  InfiniteInt.prototype.plus
    = InfiniteInt.prototype.add;

  InfiniteInt.prototype.negate = function(this: InfiniteInt) {
    return new InfiniteInt(this[_.d], this[_.s].negate());
  };
  InfiniteInt.prototype.abs = function(this: InfiniteInt) {
    return (this[_.s].lt(FiniteInt.zero)) ? this.negate() : this;
  };
  InfiniteInt.prototype.subtract = function(this: InfiniteInt, rhs) {
    if (this[_.s].eq(FiniteInt.zero)) {
      return new InfiniteInt_(rhs).negate();
    }
  
    rhs = new InfiniteInt_(rhs);
    if (rhs[_.s].eq(FiniteInt.zero)) {
      return this.identity();
    }
    if (this[_.s].neq(rhs[_.s])) {
      rhs = rhs.negate();
      return this.add(rhs);
    }
  
    let m = this;
    // negative - negative => -|a| - -|b| => -|a| + |b| => |b| - |a|
    if (this[_.s].lt(FiniteInt.zero)) {
      m = new InfiniteInt(rhs[_.d], FiniteInt.one);
      rhs = new InfiniteInt(this[_.d], FiniteInt.one);
    }
  
    // Both are positive => a - b
    let sign = m.compareAbs(rhs);
    if (sign === 0) {
      return InfiniteInt_.zero;
    }
    else if (sign < 0) {
      // swap m and n
      let t = rhs;
      rhs = m;
      m = t;
    }
  
    // a > b
    let a = m[_.d];
    let b = rhs[_.d];
    let al = a.length;
    let bl = b.length;
    let diff = new Array<FiniteInt>(al); // al >= bl since a > b
    let borrow = FiniteInt.zero;
    let i: T.Int;
  
    for (i = 0; i < bl; i++) {
      let digit = a[i].sub(borrow).sub(b[i]);
      if (digit.lt(FiniteInt.zero)) {
        digit = digit.add(InfiniteInt_.base)
        borrow = FiniteInt.one;
      }
      else {
        borrow = FiniteInt.zero;
      }
      diff[i] = digit;
    }
    for (i = bl; i < al; i++) {
      let digit = a[i].sub(borrow);
      if (digit.lt(FiniteInt.zero)) {
        digit = digit.add(InfiniteInt_.base);
      }
      else {
        diff[i++] = digit;
        break;
      }
      diff[i] = digit;
    }
    for ( ; i < al; i++) {
      diff[i] = a[i];
    }
  
    return new InfiniteInt(diff, new FiniteInt(sign));
  };
  InfiniteInt.prototype.minus
    = InfiniteInt.prototype.sub
    = InfiniteInt.prototype.subtract;
  InfiniteInt.prototype.multiply = function(this: InfiniteInt, rhs) {
    // TODO: Consider adding Karatsuba multiplication for large numbers
    if (this[_.s].eq(FiniteInt.zero)) {
      return InfiniteInt_.zero;
    }
  
    rhs = new InfiniteInt_(rhs);
    if (rhs[_.s].eq(FiniteInt.zero)) {
      return InfiniteInt_.zero;
    }
    if (this.isUnit()) {
      if (this[_.s].lt(FiniteInt.zero)) {
        return rhs.negate();
      }
      return rhs;
    }
    if (rhs.isUnit()) {
      if (rhs[_.s].lt(FiniteInt.zero)) {
        return this.negate();
      }
      return this;
    }
    if (this === rhs) {
      return this.square();
    }
  
    let r = (this[_.d].length >= rhs[_.d].length);
    let a = (r ? this : rhs)[_.d]; // a will be longer than b
    let b = (r ? rhs : this)[_.d];
    let al = a.length;
    let bl = b.length;
  
    let pl = al + bl;
    let partial = new Array<FiniteInt>(pl);
    let i: T.Int, j: T.Int;
    for (i = 0; i < pl; i++) {
      partial[i] = FiniteInt.zero;
    }
  
    let carry = FiniteInt.zero;
    for (i = 0; i < bl; i++) {
      let bi = b[i];
      let jlimit = al + i;
      let digit: FiniteInt;
      for (j = i; j < jlimit; j++) {
        digit = partial[j].add(bi.mul(a[j - i])).add(carry);
        let [q, r] = digit.div(InfiniteInt_.base);
        carry = q;
        partial[j] = r;
      }
      if (carry.neq(FiniteInt.zero)) {
        digit = partial[j].add(carry);
        let [q, r] = digit.div(InfiniteInt_.base);
        carry = q;
        partial[j] = r;
      }
    }
    return new InfiniteInt(partial, this[_.s].mul(rhs[_.s]));
  };
  InfiniteInt.prototype.multiplyKaratsuba = function (this: InfiniteInt, rhs) {
    rhs = new InfiniteInt_(rhs);
    let multiplyKaratsuba = (x: InfiniteInt, y: InfiniteInt): InfiniteInt => {
      let n = x.length().max(y.length());
      if (n.lte(InfiniteInt_.small[3])) {
        return x.multiply(y);
      }
      n = n.div(InfiniteInt_.small[2]);
      let a = x.lowerBits(n);
      let b = x.higherBits(n);
      let c = y.lowerBits(n);
      let d = y.higherBits(n);
      let ac = multiplyKaratsuba(a, c);
      let bd = multiplyKaratsuba(b, d);
      let abcd = multiplyKaratsuba(a.add(b), c.add(d));
      let product = ac;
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
  InfiniteInt.prototype.square = function(this: InfiniteInt) {
    // Normally, squaring a 10-digit number would take 100 multiplications.
    // Of these 10 are unique diagonals, of the remaining 90 (100-10), 45 are repeated.
    // This procedure saves (N*(N-1))/2 multiplications, (e.g., 45 of 100 multiplies).
    // Based on code by Gary Darby, Intellitech Systems Inc., www.DelphiForFun.org
    if (this[_.s].eq(FiniteInt.zero)) {
      return InfiniteInt_.zero;
    }
    if (this.isUnit()) {
      return InfiniteInt_.one;
    }

    let digits = this[_.d];
    let length = digits.length;
    let imult1 = new Array<FiniteInt>(length + length + 1);
    for (let i = 0; i < imult1.length; i++) {
      imult1[i] = FiniteInt.zero;
    }
    let product: FiniteInt, carry: FiniteInt, k: T.Int;
    let i: T.Int;

    // Calculate diagonal
    for (i = 0; i < length; i++) {
      k = i * 2;
      product = digits[i].mul(digits[i]);
      let [q, r] = product.div(InfiniteInt_.base);
      carry = q;
      imult1[k] = r;
      imult1[k + 1] = carry;
    }

    // Calculate repeating part
    for (i = 0; i < length; i++) {
      carry = FiniteInt.zero;
      k = i * 2 + 1;
      for (let j = i + 1; j < length; j++, k++) {
        product = digits[j].mul(digits[i]).mul(2).add(imult1[k]).add(carry);
        let [q, r] = product.div(InfiniteInt_.base);
        carry = q;
        imult1[k] = r;
      }
      k = length + i;
      let digit = carry.add(imult1[k]);
      let [q, r] = digit.div(InfiniteInt_.base);
      carry = q;
      imult1[k] = r;
      imult1[k + 1] = imult1[k + 1].add(carry);
    }

    return new InfiniteInt(imult1, FiniteInt.one);
  };
  // Throws an exception if n is outside of (-InfiniteInt.base, -1] or
  // [1, InfiniteInt.base).  It's not necessary to call this, since the
  // other division functions will call it if they are able to.
  InfiniteInt.prototype.divRemSmall = function(this: InfiniteInt, n) {
    let r: InfiniteInt;
    if (n === 0) {
      throw new Error("Divide by zero");
    }

    let n_s = new FiniteInt(n < 0 ? -1 : 1);
    let sign = this[_.s].mul(n_s);
    n = Math.abs(n);

    if (n < 1 || n >= InfiniteInt_.base.value()) {
      throw new Error("Argument out of range");
    }

    if (this[_.s].eq(FiniteInt.zero)) {
      return [InfiniteInt_.zero, InfiniteInt_.zero];
    }

    if (n === 1 || n === -1) {
      return [(sign.eq(FiniteInt.one)) ? this.abs() : new InfiniteInt(this[_.d], sign), InfiniteInt_.zero];
    }

    // 2 <= n < InfiniteInt_base

    // divide a single digit by a single digit
    if (this[_.d].length === 1) {
      let [q0, r0] = this[_.d][0].div(n);
      let q = new InfiniteInt([q0], FiniteInt.one);
      r = new InfiniteInt([r0], FiniteInt.one);
      if (sign.lt(FiniteInt.zero)) {
        q = q.negate();
      }
      if (this[_.s].lt(FiniteInt.zero)) {
        r = r.negate();
      }
      return [q, r];
    }

    let digits = this[_.d].slice();
    let quot = new Array<FiniteInt>(digits.length);
    let part = FiniteInt.zero;
    let diff = FiniteInt.zero;
    let i = 0;
    let guess: FiniteInt;

    while (digits.length) {
      part = part.mul(InfiniteInt_.base).add(digits[digits.length - 1]);
      if (part.lt(n)) {
        quot[i++] = FiniteInt.zero;
        digits.pop();
        diff = InfiniteInt_.base.mul(diff).add(part);
        continue;
      }
      guess = part.div(n)[0];

      let check = guess.mul(n);
      diff = part.sub(check);
      quot[i++] = guess;

      digits.pop();
      part = diff;
    }

    r = new InfiniteInt([diff], FiniteInt.one);
    if (this[_.s].lt(FiniteInt.zero)) {
      r = r.negate();
    }
    return [new InfiniteInt(quot.reverse(), sign), r];
  };
  InfiniteInt.prototype.divRem = function(this: InfiniteInt, rhs) {
    rhs = new InfiniteInt_(rhs);
    if (rhs[_.s].eq(FiniteInt.zero)) {
      throw new Error("Divide by zero");
    }
    if (this[_.s].eq(FiniteInt.zero)) {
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
  
    let sign = this[_.s].mul(rhs[_.s]);
    let a = rhs.abs();
    let b_digits = this[_.d];
    let b_index = b_digits.length;
    let quot: FiniteInt[] = [];
    let guess: FiniteInt;
  
    let part = new InfiniteInt([], FiniteInt.zero);
  
    while (b_index) {
      part[_.d].unshift(b_digits[--b_index]);
      part = new InfiniteInt(part[_.d], FiniteInt.one);
  
      if (part.compareAbs(rhs) < 0) {
        quot.push(FiniteInt.zero);
        continue;
      }

      if (part[_.s].eq(FiniteInt.zero)) {
        guess = FiniteInt.zero;
      } else {
        let xlen = part[_.d].length, ylen = a[_.d].length;
        let highx = part[_.d][xlen - 1].mul(InfiniteInt_.base).add(part[_.d][xlen - 2]);
        let highy = a[_.d][ylen - 1].mul(InfiniteInt_.base).add(a[_.d][ylen - 2]);
        if (part[_.d].length > a[_.d].length) {
          // The length of part._d can either match a._d length,
          // or exceed it by one.
          highx = highx.add(FiniteInt.one).mul(InfiniteInt_.base);
        }
        let [q, r] = highx.div(highy);
        if (r.neq(FiniteInt.zero)) {
          q = q.add(FiniteInt.one);
        }
        let ceiling = q;
        guess = ceiling;
      }

      let check: InfiniteInt;
      do {
        check = a.multiplySingleDigit(guess.value());
        if (check.compareAbs(part) <= 0) {
          break;
        }
        guess = guess.sub(FiniteInt.one);
      } while (guess.toBool());
  
      quot.push(guess);
      if (!(guess.toBool())) {
        continue;
      }
      let diff = part.subtract(check);
      part[_.d] = diff[_.d].slice();
    }
  
    return [new InfiniteInt(quot.reverse(), sign), new InfiniteInt(part[_.d], this[_.s])];
  };
  InfiniteInt.prototype.divMod = InfiniteInt.prototype.divRem;
  InfiniteInt.prototype.div = function (this: InfiniteInt, divisor) {
    return this.divMod(divisor)[0];
  };
  InfiniteInt.prototype.mod = function (this: InfiniteInt, divisor) {
    return this.divMod(divisor)[1];
  };
  InfiniteInt.prototype.quotient = InfiniteInt.prototype.div;
  InfiniteInt.prototype.remainder = InfiniteInt.prototype.mod;
  // Multiply a InfiniteInt by a single-digit native number
  // Assumes that this and n are >= 0
  // This is not really intended to be used outside the library itself
  InfiniteInt.prototype.multiplySingleDigit = function(this: InfiniteInt, n) {
    if (n === 0 || this[_.s].eq(FiniteInt.zero)) {
      return InfiniteInt_.zero;
    }
    if (n === 1) {
      return this;
    }

    let digit: FiniteInt;
    if (this[_.d].length === 1) {
      digit = this[_.d][0].mul(n);
      if (digit.gte(InfiniteInt_.base)) {
        let [q, r] = digit.div(InfiniteInt_.base);
        return new InfiniteInt([r, q], FiniteInt.one);
      }
      return new InfiniteInt([digit], FiniteInt.one);
    }

    if (n === 2) {
      return this.add(this);
    }
    if (this.isUnit()) {
      return new InfiniteInt([new FiniteInt(n)], FiniteInt.one);
    }

    let a = this[_.d];
    let al = a.length;

    let pl = al + 1;
    let partial = new Array<FiniteInt>(pl);
    for (let i = 0; i < pl; i++) {
      partial[i] = FiniteInt.zero;
    }

    let carry = FiniteInt.zero;
    let j: T.Int;
    for (j = 0; j < al; j++) {
      digit = a[j].mul(n).add(carry);
      let [q, r] = digit.div(InfiniteInt_.base);
      carry = q;
      partial[j] = r;
    }
    if (carry.toBool()) {
      partial[j] = carry;
    }

    return new InfiniteInt(partial, FiniteInt.one);
  };
  InfiniteInt.prototype.compareAbs = function(this: InfiniteInt, rhs) {
    if (this === rhs) {
      return 0;
    }
  
    if (!(InfiniteInt_.is(rhs))) {
      rhs = new InfiniteInt_(rhs);
    }
  
    if (this[_.s].eq(FiniteInt.zero)) {
      return (rhs[_.s].neq(FiniteInt.zero)) ? -1 : 0;
    }
    if (rhs[_.s].eq(FiniteInt.zero)) {
      return 1;
    }
  
    let l = this[_.d].length;
    let nl = rhs[_.d].length;
    if (l < nl) {
      return -1;
    } else if (l > nl) {
      return 1;
    }
  
    let a = this[_.d];
    let b = rhs[_.d];
    for (let i = l - 1; i >= 0; i--) {
      if (a[i].neq(b[i])) {
        return a[i].lt(b[i]) ? -1 : 1;
      }
    }
  
    return 0;
  };
  InfiniteInt.prototype.compare = function(this: InfiniteInt, n) {
    if (this === n) {
      return 0;
    }
    n = new InfiniteInt_(n);
  
    if (this[_.s].eq(FiniteInt.zero)) {
      return -(n[_.s].value());
    }
  
    if (this[_.s].eq(n[_.s])) { // both positive or both negative
      let cmp = this.compareAbs(n);
      return this[_.s].mul(cmp).value();
    } else {
      return this[_.s].value();
    }
  };
  InfiniteInt.prototype.isUnit = function(this: InfiniteInt) {
    return 0 ||
    this === InfiniteInt_.one ||
    this === InfiniteInt_.minusOne ||
    (this[_.d].length === 1 && this[_.d][0].eq(FiniteInt.one));
  };
  InfiniteInt.prototype.lt = function (this: InfiniteInt, rhs) {
    return this.compare(rhs) < 0;
  };
  InfiniteInt.prototype.gt = function (this: InfiniteInt, rhs) {
    return this.compare(rhs) > 0;
  };
  InfiniteInt.prototype.lte = function (this: InfiniteInt, rhs) {
    return !(this.gt(rhs));
  };
  InfiniteInt.prototype.gte = function (this: InfiniteInt, rhs) {
    return !(this.lt(rhs));
  };
  InfiniteInt.prototype.eq = function (this: InfiniteInt, rhs) {
    return !(this.lt(rhs)) && !(this.gt(rhs));
  };
  InfiniteInt.prototype.neq = function (this: InfiniteInt, rhs) {
    return !(this.eq(rhs));
  };
  InfiniteInt.prototype.squareRootBinarySearch = function (this: InfiniteInt) {
    let low = InfiniteInt_.one;
    let high = this.identity();
    while (low.lte(high)) {
      let mid = low.add(high).div(InfiniteInt_.small[2]);
      if (mid.square().gt(this)) {
        high = mid.subtract(InfiniteInt_.one);
      } else {
        low = mid.add(InfiniteInt_.one);
      }
    }
    return high;
  };
  InfiniteInt.prototype.sqrt
    = InfiniteInt.prototype.squareRoot
    = InfiniteInt.prototype.squareRootBinarySearch;
  InfiniteInt.prototype.isEven = function (this: InfiniteInt) {
    let digits = this[_.d];
    return this[_.s].eq(FiniteInt.zero) || digits.length === 0 || (digits[0].div(2)[1].eq(FiniteInt.zero));
  };
  InfiniteInt.prototype.isOdd = function (this: InfiniteInt) {
    return !(this.isEven());
  };
  InfiniteInt.prototype.isPositive = function (this: InfiniteInt) {
    return this[_.s].isPositive();
  };
  InfiniteInt.prototype.isNegative = function (this: InfiniteInt) {
    return this[_.s].isNegative();
  };
  InfiniteInt.prototype.pow = function (this: InfiniteInt, rhs) {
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
      } else {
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
    let x = this;
    let aux = InfiniteInt_.one;
    let two = InfiniteInt_.small[2];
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
  InfiniteInt.prototype.modPow = function (this: InfiniteInt, exponent, modulus) {
    exponent = new InfiniteInt_(exponent);
    modulus = new InfiniteInt_(modulus);

    let result = InfiniteInt_.one;
    let base = this;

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
  InfiniteInt.prototype.shiftLeft = function (this: InfiniteInt, offset) {
    offset = new InfiniteInt_(offset);

    let d = this[_.d];
    let r: FiniteInt[] = [];
    while (!((offset = offset.subtract(InfiniteInt_.one)).isNegative())) {
      r.push(FiniteInt.zero);
    }
    d = r.concat(d);
    return new InfiniteInt(d, this[_.s]);
  };
  InfiniteInt.prototype.shiftRight = function (this: InfiniteInt, offset) {
    offset = new InfiniteInt_(offset);

    let d = this[_.d].slice();
    while (!((offset = offset.subtract(InfiniteInt_.one)).isNegative())) {
      d.pop();
    }
    return new InfiniteInt(d, this[_.s]);
  };
  InfiniteInt.prototype.higherBits = function (this: InfiniteInt, n) {
    n = new InfiniteInt_(n);
    return new InfiniteInt(this[_.d].slice(Number(n.toString())), this[_.s]);
  };
  InfiniteInt.prototype.lowerBits = function (this: InfiniteInt, n) {
    return new InfiniteInt(this[_.d].slice(0, Number(n.toString())), this[_.s]);
  };
  InfiniteInt.prototype.length = function (this: InfiniteInt) {
    return new InfiniteInt_(this[_.d].length);
  };
  InfiniteInt.prototype.max = function (this: InfiniteInt, rhs) {
    rhs = new InfiniteInt_(rhs);
    return 0 ||
    this.lt(rhs) ? rhs : this;
  };
  InfiniteInt.prototype.min = function (this: InfiniteInt, rhs) {
    rhs = new InfiniteInt_(rhs);
    return 0 ||
    this.lt(rhs) ? this : rhs;
  };
  InfiniteInt.prototype.increment = function (this: InfiniteInt) {
    return this.add(InfiniteInt_.one);
  };
  InfiniteInt.prototype.inc = InfiniteInt.prototype.increment;
  InfiniteInt.prototype.decrement = function (this: InfiniteInt) {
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

export {
  InfiniteInt,
  InfiniteInt as BigInt
}
export default InfiniteInt;

function f0() {
  let a = new InfiniteInt('133');
  let b = new InfiniteInt('2002');
  let c = a.add(b);
  let d = c.divRemSmall(3);
  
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
  let d = a.multiply(b).add(c);
  let e = d.divRem('12344');
  var f = a.sub(c);

  console.log({
    a: a.toString(),
    b: b.toString(),
    c: c.toString(),
    d: d.toString(),
    e: e.toString(),
    f: f[_.d].map(_ => _.value()),
  }); // '1234567890987654321'
}
function f2() {
  let a = new InfiniteInt('738469332');
  let b = new InfiniteInt('52792');
  let [c, d] = a.divRem(b);
  console.log({
    c: c.toString(),
    d: d.toString(),
  });
}
function f3() {
  let a = new InfiniteInt(53896389781481);
  let b = a.squareRootBinarySearch();
  console.log({
    b: b.toString(),
  })
}
function f4() {
  let a = new InfiniteInt(4);
  let b = a.pow(5);
  console.log({
    a: a.toString(),
    b: b.toString(),
  });
}
function f5() {
  let a = new InfiniteInt(4);
  let b = a.modPow(5, 7);
  console.log({
    a: a.toString(),
    b: b.toString(),
  });
}
function f6() {
  let a = new InfiniteInt('43753446324624375344632462646644134624894375344632462');
  let b = new InfiniteInt('64664413462489437534463246243753446324624375344632462646644134624894375344632462');
  let c = a.multiplyKaratsuba(b);
  let d = c.div(a);
  let e = c.div(b);
  console.log({
    a: a.toString(),
    e: e.toString(),
    b: b.toString(),
    d: d.toString(),
    c: c.toString(),
  });
}