let add_0 = x => y => (
	(function add(x, y) {
		let carry = (x & y) << 1;
		x ^= y;
		y = carry;
		return y ? add(x, y) : x;
	})(x, y)
);
let add_1 = x => y => {
	while (y) {
		let carry = (x & y) << 1;
		x ^= y;
		y = carry;
	}
	return x;
};
let add = add_1;

let sub = x => y => {
	while (y) {
		let carry = (~x & y) << 1;
		x ^= y;
		y = carry;
	}
	return x;
};
let sub_ = x => y => sub(y)(x);

let mul = x => y => {
	let yneg = negative(y);
	if (yneg) {
		y = add(~y)(1);
	}
	let k = 0;
	while (y) {
		if (y & 1) {
			k = add(x)(k);
		}
		x <<= 1;
		y >>= 1;
	}
	if (yneg) {
		k = add(~k)(1);
	}
	return k;
};

let pow = base => power => {
	if (negative(power))
		throw new Error;
	if (eq(power)(2))
		return mul(base)(base);
	let k = 1;
	while (power) {
		if (power & 1) {
			k = mul(base)(k);
		}
		base = pow(base)(2);
		power >>= 1;
	}
	return k;
};

let div_0 = n => d => {
	let q = 0, r = 0;
	let msb = msb32(n);
	for (; msb; msb >>= 1) {
		r <<= 1;
		r |= n & msb ? 1 : 0;
		if (!lt(r)(d)) {
			r = sub_(d)(r);
			q |= msb;
		}
	}
	return [q, r];
};
let div_1 = n => d => {
	let q = 0, r = 0, msb = 0;
	for (let t = n; t; t = t >>> 1, msb++);
	for (let i = msb; i--;) {
		r <<= 1;
		r |= (n >> i) & 1;
		if (gte(r)(d)) {
			r = sub_(d)(r);
			q |= 1 << i;
		}
	}
	return [q, r];
};

let div_2 = n => d => {
	let remainder = 0;
	let division = (dividend, divisor) => {
		if (eq(divisor)(dividend)) {
			remainder = 0;
			return 1;
		} else if (lt(dividend)(divisor)) {
			remainder = dividend;
			return 0;
		}   

		let quotient = 1;
		let tempdivisor = divisor;
		while (lte(tempdivisor << 1)(dividend)) {
			tempdivisor = tempdivisor << 1;
			quotient = quotient << 1;
		}
		quotient = add(quotient)(division(sub(dividend)(tempdivisor), divisor));

		return quotient;
	};
	return [division(n, d), remainder];
};
div_2 = n => d => {
	let division = (dividend, divisor) => {
		if (eq(divisor)(dividend)) {
			let quotient = 1, remainder = 0;
			return [quotient, remainder];
		} else if (lt(dividend)(divisor)) {
			let quotient = 0, remainder = dividend;
			return [quotient, remainder];
		}   

		let tempdivisor = divisor;
		let quotient = 1;
		while (lte(tempdivisor << 1)(dividend)) {
			tempdivisor = tempdivisor << 1;
			quotient = quotient << 1;
		}
		let [subQuotient, remainder] = division(sub(dividend)(tempdivisor), divisor);
		quotient = add(quotient)(subQuotient);

		return [quotient, remainder];
	};
	return division(n, d);
};
div_2 = n => d => {
	let signN = (n >> 31) & 1;
	let signD = (d >> 31) & 1;
	if (signN)
		n = negate(n);
	if (signD)
		d = negate(d);

	let division = (dividend, divisor) => {
		if (eq(divisor)(dividend)) {
			let quotient = 1, remainder = 0;
			return [quotient, remainder];
		} else if (lt(dividend)(divisor)) {
			let quotient = 0, remainder = dividend;
			return [quotient, remainder];
		}   

		let tempdivisor = divisor;
		let quotient = 1;
		while (lte(tempdivisor << 1)(dividend)) {
			tempdivisor = tempdivisor << 1;
			quotient = quotient << 1;
		}
		let [subQuotient, remainder] = division(sub(dividend)(tempdivisor), divisor);
		quotient = add(quotient)(subQuotient);

		return [quotient, remainder];
	};
	let [quotient, remainder] = division(n, d);

	if (signN) {
		quotient = add(1)(quotient);
		remainder = add(d)(negate(remainder));
		if (!signD)
			quotient = negate(quotient);
	} else if (signD) {
		quotient = negate(quotient);
	}
	return [quotient, remainder];
};
let div_3 = n => d => {
	function longDivision(N, D) {
		let Q = 0; //quotient and remainder
		let R = 0;
		let n = mostSignificantBitIn(N);
		for (let i = n; i >= 0; i--) { 
			R = R << 1;
			R = setBit(R, 0, getBit(N, i));
			if (R >= D) {
				R = R - D;
				Q = setBit(Q, i, 1);
			}
		}
		return [Q, R];
	}
	function mostSignificantBitIn(N) {
		for (let i = 31; i >= 0; i--) {
			if (N & (1 << i))
				return i ;
		}
		return 0;
	}
	function getBit(N, i) {
		return (N & (1 << i)) >> i;
	}
	function setBit(N, i, value) {
		return N | (value << i);
	}
	function divideWithoutDivision(dividend, divisor) {
		let negativeResult = (dividend < 0) ^ (divisor < 0);
		dividend = Math.abs(dividend);
		divisor = Math.abs(divisor);
		let [quotient, remainder] = longDivision(dividend, divisor);
		quotient = negativeResult ? -quotient : quotient;
		return [quotient, remainder];
	}
	return divideWithoutDivision(n, d);
};
/** copied from online */
let div_5 = n => d => {
	let remainder = 0;
	let division = (dividend, divisor) => {
		let quotient = 1;

		let neg = 1;
		if ((dividend > 0 && divisor < 0) || (dividend < 0 && divisor > 0))
			neg = -1;

		// Convert to positive
		let tempdividend = (dividend < 0) ? -dividend : dividend;
		let tempdivisor = (divisor < 0) ? -divisor : divisor;

		if (tempdivisor == tempdividend) {
			remainder = 0;
			return 1 * neg;
		}
		else if (tempdividend < tempdivisor) {
			if (dividend < 0)
				remainder = tempdividend * neg;
			else
				remainder = tempdividend;
			return 0;
		}
		while (tempdivisor << 1 <= tempdividend) {
			tempdivisor = tempdivisor << 1;
			quotient = quotient << 1;
		}

		if (dividend < 0)
			quotient = quotient * neg + division(-(tempdividend - tempdivisor), divisor);
		else
			quotient = quotient * neg + division(tempdividend - tempdivisor, divisor);
		return quotient;
	};
	return [division(n, d), remainder];
};
let div_6 = n => d => {
	let align = (a, b) => {
		while (b < a) b <<= 1;
  		return b;
	}
	let divide = (a, b) => {
		let temp = b;
		let result = 0;
		b = align(a, b);
		do {
			result <<= 1;
			if (a >= b) {
				a = sub(a)(b);
				result = result | 1;
			}
			b >>= 1;
		} while (b >= temp);
		return result;
	};
	return divide(n, d);
}
let div = div_0;

let lte_0 = x => y => {
	// the most significant bit that differs
	let msb = msb32(x ^ y);
	return !((y & msb) ^ msb);// y containes the bit
};
let lte = lte_0;

let gte = x => y => (
	lte(y)(x)
);

let gt = x => y => (
	!lte(x)(y)
);

let lt = x => y => (
	gt(y)(x)
);

let neq = x => y => (
	!!(x ^ y)
)

let eq = x => y => (
	!(x ^ y)
)

let min = x => y => (
	lte(x)(y) ? x : y
);

let max = x => y => (
	gt(x)(y) ? x : y
);

let positive = x => (
	!((x >> 31) & 1)
);

let negate = x => (
	add(~x)(1)
);

let negative = x => (
	!positive(x)
);

let msb32 = x => {
	let msb = x;
    msb |= (msb >> 1);
    msb |= (msb >> 2);
    msb |= (msb >> 4);
    msb |= (msb >> 8);
    msb |= (msb >> 16);
	msb = sub(msb)(msb >> 1);
	return msb;
};
msb32 = x => {
	let msb = x;
    msb |= (msb >> 1);
    msb |= (msb >> 2);
    msb |= (msb >> 4);
    msb |= (msb >> 8);
    msb |= (msb >> 16);
	msb = (add(msb)(1)) >> 1;
	return msb;
};
/*
msb32 = x => {
	if (!(x ^ 1)) {
		return 1;
	} else if (x) {
		return msb32(x >> 1) << 1;
	} 
	return 0;
};
*/
let msb = msb32;

let supportFloat2 = dp => f => x => y => {
	let _x = `${x}`, ex = _x.indexOf('.') - 1,
		_y = `${y}`, ey = _y.indexOf('.') - 1,
		px = dp + ex + 1, py = dp + ey + 1;
	_x = _x.replace('.', '');
	_y = _y.replace('.', '');
	_x += Array(...Array(Math.max(px - _x.length, 0))).map(() => '0').join('');
	_y += Array(...Array(Math.max(py - _y.length, 0))).map(() => '0').join('');
	x = Number(_x.slice(0, px));
	y = Number(_y.slice(0, py));
	let k = f(x)(y), _k = `${k}`, i = _k.length - dp;
	return Number(`${_k.slice(0, i)}.${_k.slice(i)}`);
};
/*
console.log(add(344.51)(1264.1));
console.log(sub(1344.51)(-1264.1));
console.log(mul(-33.15)(-120.1));
console.log(msb(255.5));
console.log(gt(34)(33.5));

let [n, d] = [340436312, 554];
let [q, r] = div(n)(d);
let n0 = add(mul(q)(d))(r) >>> 0;
console.log({n, d, q, r, n0});
*/

let babylonianGuess = n => {
	let s = `${n}`;
	let d = Math.floor(s.length / 2);
	let guess2 = 2 * (10 ** (d - 1));
	let guess7 = 7 * (10 ** (d - 1));
	return Math.abs(guess2 ** 2 - n) < Math.abs(guess7 ** 2 - n) ? guess2 : guess7;
};
let babylonianSqrt = n => {
	if (n < 0) {
		throw new Error();
	} else if (n == 0) {
		return 0;
	}
	let x = 0, y = babylonianGuess(n);
	while (!(Math.abs(x - y) < 1e-4)) {
		x = y;
		y = (x + n / x) / 2;
		console.log({x, y});
	}
	return y;
};

let toBits = (n, i = 32) => (
	i > 0 ?
	toBits(n >> 1, i - 1) + (n & 1) :
	''
);

let squareRoot = N => {
	let msb = msb32(N);
	console.log({msb: toBits(msb)})
    let result = 0;
    while (msb) {
		let nextResult = add(msb)(result);
        if (lte(pow(nextResult)(2))(N)) {
            result = nextResult;
        }
        msb >>= 1;
    }
    return result;
}

let squareRootBinarySearch = N => {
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
};

f4();

function f0() {
	console.log(babylonianSqrt(635838))
}

function f1() {
	console.log(div_3(-144)(-13))
}

function f2() {
	let n = (1 << 25) | (1 << 27) | (1 << 23);
	let msb = msb32(n);
	console.log({
		n: toBits(n),
		msb: toBits(msb),
	})
}

function f3() {
	let base = 3;
	let power = 7;
	let exponentiation = pow(base)(power);
	console.log({base, power, exponentiation})
}

function f4() {
	for (let i = 0; i ^ 100; i = add(i)(1)) {
		let sqrt = squareRoot(i);
		console.log({i,sqrt})
	}
}

function f5() {
	for (let i = 0; i ^ 100; i = add(i)(1)) {
		let msb0 = msb32(i);
		let msb1 = 1 << (parseInt(Math.log2(i)));
		console.log({i,msb0,msb1})
	}
}