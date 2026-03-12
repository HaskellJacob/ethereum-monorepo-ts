import {
  $,
  T,
} from 'lib'

let randomInt: (min: T.Int, max: T.Int) => T.Int = (
	(min, max) => {
		if (max < min) {
			throw new Error('a valid pair of min and max is required.');
		} else if (min < max) {
			let n = max - min + 1;
			return min + Math.min(Math.floor(Math.random() * n), n - 1);
		} else {
			return min;
		}
	}
);

let FiniteInt = $.FiniteInt.clone().clone();

squareRoot();

function addition() {
  let range = 1e5;
  for (let i = 0; i ^ 1e2; i++) {
    let a0 = randomInt(0, range);
    let sign0 = randomInt(0, 1) ? 1 : -1;
    let a1 = randomInt(0, range);
    let sign1 = randomInt(0, 1) ? 1 : -1;
    a0 *= sign0;
    a1 *= sign1;
    let value0 = a0 + a1;
    let value1 = new FiniteInt(a0).add(new FiniteInt(a1)).value();
    if (value0 != value1)
      throw new Error;
    console.log({
      a0, a1,
      a2: value1,
    })
  }
}

function subtraction() {
  let range = 1e5;
  for (let i = 0; i ^ 1e2; i++) {
    let a0 = randomInt(0, range);
    let sign0 = randomInt(0, 1) ? 1 : -1;
    let a1 = randomInt(0, range);
    let sign1 = randomInt(0, 1) ? 1 : -1;
    a0 *= sign0;
    a1 *= sign1;
    let value0 = a0 - a1;
    let value1 = new FiniteInt(a0).sub(new FiniteInt(a1)).value();
    if (value0 != value1)
      throw new Error;
    console.log({
      a0, a1,
      a2: value1,
    })
  }
}

function multiplication() {
  let range = 1e2;
  for (let i = 0; i ^ 1e2; i++) {
    let a0 = randomInt(0, range);
    let sign0 = randomInt(0, 1) ? 1 : -1;
    let a1 = randomInt(0, range);
    let sign1 = randomInt(0, 1) ? 1 : -1;
    a0 *= sign0;
    a1 *= sign1;
    let value0 = a0 * a1;
    let value1 = new FiniteInt(a0).times(new FiniteInt(a1)).value();
    if (value0 != value1)
      throw new Error;
    console.log({
      a0, a1,
      a2: value1,
    })
  }
}

function division() {
  let range = 1e6;
  for (let i = 0; i ^ 1e2; i++) {
    let n = randomInt(0, range);
    let sign0 = randomInt(0, 1) ? 1 : -1;
    let d = randomInt(0, range);
    if (d == 0)
      continue;
    let sign1 = randomInt(0, 1) ? 1 : -1;
    n *= sign0;
    d *= sign1;
    let [q, r] = new FiniteInt(n).div(new FiniteInt(d));
    let n0 = q.times(d).plus(r);
    if (n0.neq(n))
      throw new Error;
    console.log({
      n, d,
      q: q.value(),
      r: r.value(),
      n0: n0.value()
    })
  }
}

function msb() {
  let n = 
    FiniteInt.one.leftShift(25)
    .or(FiniteInt.one.leftShift(27))
    .or(FiniteInt.one.leftShift(23));
  let msb = n.msb32();
  console.log({
    n: n.toBinaryString(),
    msb: msb.toBinaryString(),
  })
}

function exponentiation() {
  let base = new FiniteInt(2);
  let power = new FiniteInt(7);
  let exponentiation = base.pow(power);
  console.log({
    base: base.value(),
    power: power.value(),
    exponentiation: exponentiation.value(),
  })
}

function squareRoot() {
  let n = 12453;
  console.log({
    n,
    _0: new FiniteInt(n).sqrt().value(),
    _1: Math.sqrt(n)
  })
}

function toBinaryString() {
  let n0 = new FiniteInt(6);
  let n1 = n0.bitwiseNegation();
  let str0 = n0.toBinaryString();
  let str1 = n1.toBinaryString();
  console.log({
    n0: n0.value(),
    n1: n1.value(),
    str0, l0: str0.length,
    str1, l1: str1.length,
  })
}