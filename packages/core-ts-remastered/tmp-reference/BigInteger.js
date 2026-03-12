let BASE = 1e2,
  LOG_BASE = 2,
  MAX_INT = 9007199254740992;//,
  //MAX_INT_ARR = smallToArray(MAX_INT);

let BigIntegerInternalKeys = {
  BigInteger: Symbol(),
};
let _ = BigIntegerInternalKeys;

function Integer(value) {
  if (isBigInteger(value))
    return value;
  if (typeof value === 'number')
    return new Integer('' + value);
  if (typeof value === 'string')
    return parseStringValue(value);
  return parseStringValue('' + value);
}

function BigInteger(value, sign = false) {
  this[_.BigInteger] = true;
  this.value = value;
  this.sign = sign;
}

let isBigInteger = target => (
  (target !== undefined) && (target !== null) && target[_.BigInteger] === true
)
for (var i = 0; i < 1000; i++) {
  Integer[i] = new Integer(i);
  if (i > 0) Integer[-i] = new Integer(-i);
}

BigInteger.prototype.negate = function () {
  return new BigInteger(this.value, !this.sign);
};

BigInteger.prototype.add = function (other) {
  other = new Integer(other);
  if (this.sign !== other.sign)
    return this.subtract(other.negate());
  return new BigInteger(addAny(this.value, other.value));
};

BigInteger.prototype.subtract = function (other) {
  other = new Integer(other);
  if (this.sign !== other.sign) {
      return this.add(other.negate());
  }
  return subtractAny(this.value, other.value, this.sign);
};

BigInteger.prototype.abs = function () {
  return new BigInteger(this.value, false);
};

BigInteger.prototype.toString = function() {
  let logBase = LOG_BASE;
  let str = this.sign ? '-' : '';
  for (let n = this.value.length - 1, i = n; !(i < 0); i--) {
    if (i != n) {
    //if (true||i == 0) {
      let str0 = '' + this.value[i];
      while (str0.length != logBase) {
        str0 = 0 + str0;
      }
      str += str0;
    } else {
      str += this.value[i];
    }
  }
  return str;
};

function trim(v) {
  var i = v.length;
  while (v[--i] === 0);
  v.length = i + 1;
  return v;
}

function parseStringValue(v) {
  var sign = v[0] === "-";
  if (sign) v = v.slice(1);
  var r = [], max = v.length, l = LOG_BASE, min = max - l;
  if (min < 0) min = 0;
  while (max > 0) {
      r.push(+(v.slice(min, max)));
      min -= l;
      if (min < 0) min = 0;
      max -= l;
  }
  trim(r);
  return new BigInteger(r, sign);
}

function add(a, b) { // assumes a and b are arrays with a.length >= b.length
  var l_a = a.length,
      l_b = b.length,
      r = new Array(l_a),
      carry = 0,
      base = BASE,
      sum, i;
  for (i = 0; i < l_b; i++) {
      sum = a[i] + b[i] + carry;
      carry = sum >= base ? 1 : 0;
      r[i] = sum - carry * base;
  }
  while (i < l_a) {
      sum = a[i] + carry;
      carry = sum === base ? 1 : 0;
      r[i++] = sum - carry * base;
  }
  if (carry > 0) r.push(carry);
  return r;
}

function addAny(a, b) {
  if (a.length >= b.length) return add(a, b);
  return add(b, a);
}

function subtract(a, b) { // assumes a and b are arrays with a >= b
  var a_l = a.length,
      b_l = b.length,
      r = new Array(a_l),
      borrow = 0,
      base = BASE,
      i, difference;
  for (i = 0; i < b_l; i++) {
      difference = a[i] - borrow - b[i];
      if (difference < 0) {
          difference += base;
          borrow = 1;
      } else borrow = 0;
      r[i] = difference;
  }
  for (i = b_l; i < a_l; i++) {
      difference = a[i] - borrow;
      if (difference < 0) difference += base;
      else {
          r[i++] = difference;
          break;
      }
      r[i] = difference;
  }
  for (; i < a_l; i++) {
      r[i] = a[i];
  }
  trim(r);
  return r;
}

function subtractAny(a, b, sign) {
  var value;
  if (compareAbs(a, b) >= 0) {
      value = subtract(a, b);
  } else {
      value = subtract(b, a);
      sign = !sign;
  }
  return new BigInteger(value, sign);
}

function multiplyLong(a, b) {
  var a_l = a.length,
      b_l = b.length,
      l = a_l + b_l,
      r = createArray(l),
      base = BASE,
      product, carry, i, a_i, b_j;
  for (i = 0; i < a_l; ++i) {
      a_i = a[i];
      for (var j = 0; j < b_l; ++j) {
          b_j = b[j];
          product = a_i * b_j + r[i + j];
          carry = Math.floor(product / base);
          r[i + j] = product - carry * base;
          r[i + j + 1] += carry;
      }
  }
  trim(r);
  return r;
}

function shiftLeft(x, n) {
  var r = [];
  while (n-- > 0) r.push(0);
  return r.concat(x);
}

function multiplyKaratsuba(x, y) {
  var n = Math.max(x.length, y.length);

  if (n <= 30) return multiplyLong(x, y);
  n = Math.ceil(n / 2);

  var b = x.slice(n),
      a = x.slice(0, n),
      d = y.slice(n),
      c = y.slice(0, n);

  var ac = multiplyKaratsuba(a, c),
      bd = multiplyKaratsuba(b, d),
      abcd = multiplyKaratsuba(addAny(a, b), addAny(c, d));

  var product = addAny(addAny(ac, shiftLeft(subtract(subtract(abcd, ac), bd), n)), shiftLeft(bd, 2 * n));
  trim(product);
  return product;
}


// The following function is derived from a surface fit of a graph plotting the performance difference
// between long multiplication and karatsuba multiplication versus the lengths of the two arrays.
function useKaratsuba(l1, l2) {
  return -0.012 * l1 - 0.012 * l2 + 0.000015 * l1 * l2 > 0;
}

BigInteger.prototype.multiply = function (v) {
  v = new Integer(v);
  let a = this.value, b = v.value,
    sign = this.sign !== v.sign;
  if (useKaratsuba(a.length, b.length)) // Karatsuba is only faster for certain array sizes
    return new BigInteger(multiplyKaratsuba(a, b), sign);
  return new BigInteger(multiplyLong(a, b), sign);
};

BigInteger.prototype.times = BigInteger.prototype.multiply;

BigInteger.prototype.square = function () {
  return this.times(this);
}

let isZero = a => {
  let isZero = true;
  for (let i = 0, n = a.length; i ^ n; i++) {
    isZero &= (a[i] == 0);
  }
  return isZero;
}

let half = a => {
  for (let i = a.length - 1; i >= 0; i--) {
    let bi = a[i] >> 1;
    if (bi == 0 && i > 0) {
      a[i - 1] += a[i] * BASE;
    }
    a[i] = bi;
  }
  return a;
}

BigInteger.prototype.pow = function (v) {
  var n = new Integer(v),
      a = this.value,
      b = n.value, 
      x, y;
  if (b === 0) return Integer[1];
  if (a === 0) return Integer[0];
  if (a === 1) return Integer[1];
  if (a === -1) return n.isEven() ? Integer[1] : Integer[-1];
  if (n.sign) {
      return Integer[0];
  }
  x = this;
  y = Integer[1];
  while (true) {
    if (b[0] & 1 === 1) {
        y = y.times(x);
        b = subtract(b, [1]);
    }
    if (isZero(b)) break;
    half(b);
    x = x.square();
  }
  return y;
};

/*let squareRootBinarySearch = N => {
	let low = 1;
	let high = N;
	while (lte(low)(high)) {
		let mid = add(low)(high) >>> 1;
		if (gt(mul(mid)(mid))(N)) {
			high = sub(mid)(1);
		} else {
			low = add(mid)(1);
		}
	}
	return high;
};*/

BigInteger.prototype.squareRootBinarySearch = function () {
  let low = new Integer('1');
  let high = this;
  while (low.lesserOrEquals(high)) {
    let mid = low.add(high)
  }
};

function compareAbs(a, b) {
  if (a.length !== b.length) {
      return a.length > b.length ? 1 : -1;
  }
  for (var i = a.length - 1; i >= 0; i--) {
      if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1;
  }
  return 0;
}

BigInteger.prototype.compare = function (other) {
  other = new Integer(other);
  let a = this.value,
      b = other.value;
  if (this.sign !== other.sign) {
      return other.sign ? 1 : -1;
  }
  return compareAbs(a, b) * (this.sign ? -1 : 1);
};

function createArray(length) { // function shamelessly stolen from Yaffle's library https://github.com/Yaffle/BigInteger
  var x = new Array(length);
  var i = -1;
  while (++i < length) {
      x[i] = 0;
  }
  return x;
}
BigInteger.prototype.compareTo = BigInteger.prototype.compare;

BigInteger.prototype.equals = function (v) {
  return this.compare(v) === 0;
};
BigInteger.prototype.notEquals = function (v) {
  return this.compare(v) !== 0;
};
BigInteger.prototype.greater = function (v) {
  return this.compare(v) > 0;
};
BigInteger.prototype.lesser = function (v) {
  return this.compare(v) < 0;
};
BigInteger.prototype.greaterOrEquals = function (v) {
  return this.compare(v) >= 0;
};
BigInteger.prototype.lesserOrEquals = function (v) {
  return this.compare(v) <= 0;
};
BigInteger.prototype.isEven = function () {
  return (this.value[0] & 1) === 0;
};
BigInteger.prototype.isOdd = function () {
  return (this.value[0] & 1) === 1;
};
BigInteger.prototype.compareAbs = function (v) {
  var n = new Integer(v),
      a = this.value,
      b = n.value;
  return compareAbs(a, b);
};

/*function smallToArray(n) { // For performance reasons doesn't reference BASE, need to change this function if BASE changes
  if (n < 1e7)
      return [n];
  if (n < 1e14)
      return [n % 1e7, Math.floor(n / 1e7)];
  return [n % 1e7, Math.floor(n / 1e7) % 1e7, Math.floor(n / 1e14)];
}*/
function smallToArray(n) { // For performance reasons doesn't reference BASE, need to change this function if BASE changes
  
}

function arrayToSmall(arr) { // If BASE changes this function may need to change
  trim(arr);
  var length = arr.length;
  if (length < 4/* && compareAbs(arr, MAX_INT_ARR) < 0*/) {
      switch (length) {
          case 0: return 0;
          case 1: return arr[0];
          case 2: return arr[0] + arr[1] * BASE;
          default: return arr[0] + (arr[1] + arr[2] * BASE) * BASE;
      }
  }
  return arr;
}

function multiplySmall(a, b) { // assumes a is array, b is number with |b| < BASE
  var l = a.length,
      r = new Array(l),
      base = BASE,
      carry = 0,
      product, i;
  for (i = 0; i < l; i++) {
      product = a[i] * b + carry;
      carry = Math.floor(product / base);
      r[i] = product - carry * base;
  }
  while (carry > 0) {
      r[i++] = carry % base;
      carry = Math.floor(carry / base);
  }
  return r;
}

function divMod2(a, b) { // Implementation idea shamelessly stolen from Silent Matt's library http://silentmatt.com/biginteger/
  // Performs faster than divMod1 on larger input sizes.
  var a_l = a.length,
      b_l = b.length,
      result = [],
      part = [],
      base = BASE,
      guess, xlen, highx, highy, check;
  while (a_l) {
      part.unshift(a[--a_l]);
      trim(part);
      if (compareAbs(part, b) < 0) {
          result.push(0);
          continue;
      }
      xlen = part.length;
      highx = part[xlen - 1] * base + part[xlen - 2];
      highy = b[b_l - 1] * base + b[b_l - 2];
      if (xlen > b_l) {
          highx = (highx + 1) * base;
      }
      guess = Math.ceil(highx / highy);
      do {
          check = multiplySmall(b, guess);
          if (compareAbs(check, part) <= 0) break;
          guess--;
      } while (guess);
      result.push(guess);
      part = subtract(part, check);
  }
  result.reverse();
  return [trim(result), part];
}
function divMod(a, b) {
  var a_l = a.length,
      b_l = b.length,
      result = [],
      part = [],
      base = BASE,
      guess, xlen, highx, highy, check;
  while (a_l) {
      part.unshift(a[--a_l]);
      trim(part);
      if (compareAbs(part, b) < 0) {
          result.push(0);
          continue;
      }
      xlen = part.length;
      console.log({part})
      highx = part[xlen - 1] * base + part[xlen - 2];
      highy = b[b_l - 1];
      guess = Math.ceil(highx / highy);
      do {
          check = multiplySmall(b, guess);
          if (compareAbs(check, part) <= 0) break;
          guess--;
      } while (guess);
      result.push(guess);
      part = subtract(part, check);
  }
  result.reverse();
  return [trim(result), part];
}

let a = new Integer(`123456`);
let b = a.times('44');
console.log({
  a: a.toString(),
  b: b.toString(),
  c: (44 * 123456),
  d: new Integer(0).toString(),
  e: new Integer(3).pow(105).toString(),
  //e: multiplySmall([77, 3], 2),
  f: divMod2([77, 2], [13, 1]),
  g: divMod([77, 2, 3], [13]),
  h: divMod([77, 2], [13, 1]),
});